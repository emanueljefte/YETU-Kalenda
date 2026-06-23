// supabase/functions/send-push/index.ts
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { notificationId } = await req.json()
    console.log('notificationId:', notificationId)

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    )

    // Busca a notificação
    const { data: notification, error: notifError } = await supabase
      .from('notifications')
      .select('*')
      .eq('id', notificationId)
      .single()

    console.log('notification:', notification)
    console.log('notifError:', notifError)

    if (!notification) {
      return new Response(
        JSON.stringify({ error: 'Notificação não encontrada' }),
        { status: 404, headers: corsHeaders }
      )
    }

    // Busca os membros da família
    let membersQuery = supabase
      .from('family_members')
      .select('user_id, profiles(push_token, name)')
      .eq('family_id', notification.family_id)
      .neq('user_id', notification.created_by)  // ← não envia para o criador

    // Se for 'selected', filtra só os membros escolhidos
    if (notification.visibility === 'selected') {
      const { data: nm } = await supabase
        .from('notification_members')
        .select('user_id')
        .eq('notification_id', notificationId)

      const ids = nm?.map((m: any) => m.user_id) ?? []
      console.log('Membros selecionados:', ids)

      if (ids.length === 0) {
        return new Response(
          JSON.stringify({ ok: true, sent: 0, reason: 'Sem membros selecionados' }),
          { headers: corsHeaders }
        )
      }

      membersQuery = membersQuery.in('user_id', ids)
    }

    const { data: members, error: membersError } = await membersQuery
    console.log('members:', members)
    console.log('membersError:', membersError)

    // Filtra só os que têm push_token
    const tokens = members
      ?.map((m: any) => (m.profiles as any)?.push_token)
      .filter(Boolean) ?? []

    console.log('tokens:', tokens)

    if (tokens.length === 0) {
      return new Response(
        JSON.stringify({ ok: true, sent: 0, reason: 'Nenhum token disponível' }),
        { headers: corsHeaders }
      )
    }

    // Envia via Expo Push API
    const messages = tokens.map((token: string) => ({
      to:    token,
      title: notification.title,
      body:  notification.body,
      sound: 'default',
      data:  {
        familyId:       notification.family_id,
        notificationId: notification.id
      }
    }))

    const pushRes = await fetch('https://exp.host/--/api/v2/push/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(messages)
    })

    const pushData = await pushRes.json()
    console.log('Expo Push resultado:', JSON.stringify(pushData))

    // Verifica erros por token
    if (pushData.data) {
      pushData.data.forEach((result: any, i: number) => {
        if (result.status === 'error') {
          console.log(`Erro no token ${tokens[i]}:`, result.message)
        }
      })
    }

    // Marca como enviada
    await supabase
      .from('notifications')
      .update({ sent: true })
      .eq('id', notificationId)

    return new Response(
      JSON.stringify({ ok: true, sent: tokens.length }),
      { headers: corsHeaders }
    )

  } catch (err: any) {
    console.log('Catch erro:', err.message)
    return new Response(
      JSON.stringify({ error: err.message }),
      { status: 500, headers: corsHeaders }
    )
  }
})