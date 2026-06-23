// supabase/functions/send-invite/index.ts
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
    const { inviteId } = await req.json()

    if (!inviteId) {
      return new Response(
        JSON.stringify({ error: 'inviteId em falta' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    )

    // Busca o convite
    const { data: invite, error: inviteError } = await supabase
      .from('invites')
      .select(`
        *,
        families ( name ),
        profiles!invites_invited_by_fkey ( name )
      `)
      .eq('id', inviteId)
      .single()

    if (inviteError || !invite) {
      return new Response(
        JSON.stringify({ error: 'Convite não encontrado' }),
        { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    const invitedBy = invite.invited_by  // user_id de quem convidou

// Busca o email de quem convidou
const { data: inviterProfile } = await supabase
  .from('profiles')
  .select('email')
  .eq('id', invitedBy)
  .single()

if (inviterProfile?.email === invite.invited_email) {
  return new Response(
    JSON.stringify({ error: 'Não podes convidar-te a ti próprio.' }),
    { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
  )
}

    const inviterName = (invite.profiles as any).name
    const familyName  = (invite.families as any).name
    const deepLink    = `agendafamiliar://invite?token=${invite.token}`

    // Verifica se o utilizador já existe
    const { data: existingUsers } = await supabase.auth.admin.listUsers()
    const userExists = existingUsers?.users?.some(
      u => u.email === invite.invited_email
    )

    console.log('User exists:', userExists)

    if (userExists) {
      // Utilizador já tem conta — envia email simples via fetch (Resend ou SMTP)
      // Usa o Magic Link para autenticar e redirecionar
      const { data: linkData, error: linkError } = await supabase.auth.admin.generateLink({
        type: 'magiclink',
        email: invite.invited_email,
        options: {
          redirectTo: deepLink
        }
      })

      console.log('Magic link error:', linkError)

      if (linkError) {
        // Fallback — envia só o deep link por email
        await sendEmail({
          to: invite.invited_email,
          inviterName,
          familyName,
          link: deepLink  // ← utilizador já tem conta, só precisa do deep link
        })
      } else {
        await sendEmail({
          to: invite.invited_email,
          inviterName,
          familyName,
          link: (linkData as any)?.properties?.action_link ?? deepLink
        })
      }
    } else {
      // Utilizador novo — cria conta e envia convite
      const { error: emailError } = await supabase.auth.admin.inviteUserByEmail(
        invite.invited_email,
        {
          redirectTo: 'agendafamiliar://invite?token=' + invite.token,
          data: {
            inviter_name: inviterName,
            family_name:  familyName,
          }
        }
      )

      if (emailError) {
        console.log('Erro invite:', emailError.message)
        return new Response(
          JSON.stringify({ error: emailError.message }),
          { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }
    }

    return new Response(
      JSON.stringify({ ok: true }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (err) {
    console.log('Catch erro:', err.message)
    return new Response(
      JSON.stringify({ error: err.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})

// ── Função auxiliar para enviar email via SMTP do Supabase ──
async function sendEmail({ to, inviterName, familyName, link }: {
  to: string
  inviterName: string
  familyName: string
  link: string
}) {
  // Usa a API interna do Supabase para enviar email via SMTP configurado
  const res = await fetch(`${Deno.env.get('SUPABASE_URL')}/functions/v1/send-email`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ to, inviterName, familyName, link })
  })
  return res
}