import { useFamily } from '@/src/hooks/useFamily'
import { supabase } from '@/src/lib/supabase'
import { useAuth } from '@/src/providers/AuthContext'
import { useEffect, useState } from 'react'
import { Alert, Clipboard } from 'react-native'
import AddMemberPage from '../../src/components/features/member/AddMember'

export default function Index() {
  const { profile, familyId }           = useAuth()
  const {members} = useFamily()
  const [email, setEmail]     = useState('')
  const [role, setRole]       = useState<'admin' | 'member'>('member')
  const [pendingList, setPendingList] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  
  useEffect(() => {
    fetchPending()
  }, [familyId])

  // ── Busca convites pendentes ──────────────────────────────
  const fetchPending = async () => {
    if (!familyId) return
    
    const { data } = await supabase
    .from('invites')
      .select('*')
      .eq('family_id', familyId)
      .eq('status', 'pending')
      .order('created_at', { ascending: false })
      
      setPendingList(data ?? [])
    }
    
    // ── Enviar convite ────────────────────────────────────────
    const handleSendInvite = async () => {
    
      if (!email.trim()) {
      Alert.alert('Convite', 'Insere um e-mail válido.')
      return
    }
    if (!familyId) {
      Alert.alert('Erro', 'Família não encontrada.')
      return
    }

    // ← Bloqueia convite para si próprio
  if (email.trim().toLowerCase() === profile?.email?.toLowerCase()) {
    Alert.alert('Convite', 'Não podes convidar-te a ti próprio.')
    return
  }

  // Verifica se já é membro da família
  const alreadyMember = members.some(
    m => m.email?.toLowerCase() === email.trim().toLowerCase()
  )
  if (alreadyMember) {
    Alert.alert('Convite', 'Este utilizador já é membro da família.')
    return
  }

    // Verifica se já existe convite pendente para este email
    const already = pendingList.find(i => i.invited_email === email.trim())
    if (already) {
      Alert.alert('Convite', 'Já existe um convite pendente para este e-mail.')
      return
    }

    setLoading(true)

    // 1. Cria o convite na tabela
    const { data: invite, error } = await supabase
      .from('invites')
      .insert({
        family_id:      familyId,
        invited_by:     profile!.id,
        invited_email:  email.trim().toLowerCase(),
        role           // guarda o role pretendido no convite
      })
      .select()
      .single()

    if (error || !invite) {
      Alert.alert('Erro', error?.message ?? 'Erro ao criar convite.')
      setLoading(false)
      return
    }

    // 2. Chama a Edge Function para enviar o email
    const { data: fnData, error: fnError } = await supabase.functions.invoke('send-invite', {
  body: { inviteId: invite.id }
})

console.log('Edge Function resposta:', fnData)
console.log('Edge Function erro:', fnError)
console.log('Edge Function erro msg:', fnError?.message)

    setLoading(false)

    if (fnError) {
      Alert.alert('Erro', 'Convite criado mas o email falhou. Tenta novamente.')
      return
    }

    Alert.alert('Sucesso', `Convite enviado para ${email}`)
    setEmail('')
    fetchPending() 
  }

  // ── Cancelar convite ──────────────────────────────────────
  const handleCancel = async (id: string) => {
    Alert.alert('Cancelar convite', 'Tens a certeza?', [
      { text: 'Não', style: 'cancel' },
      {
        text: 'Sim',
        style: 'destructive',
        onPress: async () => {
          await supabase
            .from('invites')
            .update({ status: 'cancelled' })
            .eq('id', id)

          fetchPending()
        }
      }
    ])
  }

  // ── Copiar link ───────────────────────────────────────────
  const copyToClipboard = () => {
    Clipboard.setString(`agendafamiliar://invite?family=${familyId}`)
    Alert.alert('Copiado', 'Link copiado para a área de transferência')
  }
  return (
    <AddMemberPage copyToClipboard={copyToClipboard} email={email} loading={loading} onCancel={handleCancel} onSendInvite={handleSendInvite} pendingList={pendingList} role={role} setEmail={setEmail} setRole={setRole} />
  )
}