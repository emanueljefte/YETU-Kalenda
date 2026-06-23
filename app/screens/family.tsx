import FamilyPage from '@/src/components/features/family/Family'
import { ROLE_LABEL } from '@/src/constants/family_rules'
import { useAuth } from '@/src/providers/AuthContext'
import { MemberProfiles } from '@/src/types/member.type'
import { router } from 'expo-router'
import { useEffect, useState } from 'react'
import { ActivityIndicator, Alert, View } from 'react-native'
import { useFamily } from '../../src/hooks/useFamily'
import { supabase } from '../../src/lib/supabase'

export default function Index() {
  const { profile, familyId, families, refreshFamily, logoutProfile } = useAuth()
  const { roleLabel } = useFamily()

  const [members, setMembers]   = useState<MemberProfiles[]>([])
  const [loading, setLoading]   = useState(true)
  const [family, setFamily]     = useState<{ name: string; created_by: string, color: string, emoji: string } | null>(null)

  const isAdmin = members.find(m => m.user_id === profile?.id)?.role === 'admin'

  // ── Fetch ───────────────────────────────────────────────────

  useEffect(() => {
    if (!familyId) return
    fetchData()
  }, [familyId])

  const fetchData = async () => {
    const [{ data: familyData }, { data: membersData }] = await Promise.all([
      supabase
        .from('families')
        .select('name, created_by, color, emoji')
        .eq('id', familyId!)
        .single(),
      supabase
        .from('family_members')
        .select(`
          id, user_id, role, joined_at,
          profiles ( name, email, avatar_url, member_role, custom_role )
        `)
        .eq('family_id', familyId!)
        .order('joined_at', { ascending: true })
    ])

    setFamily(familyData as any)
    setMembers(membersData ?? [] as any)
    setLoading(false)
  }

  // ── Helpers ─────────────────────────────────────────────────

  const getMemberRoleLabel = (member: MemberProfiles) => {
    const mr = member.profiles.member_role
    if (!mr) return 'Membro'
    if (mr === 'outro') return member.profiles.custom_role ?? 'Outro'
    return ROLE_LABEL[mr] ?? 'Membro'
  }

  const formatJoinedAt = (iso: string) =>
    new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })

  // ── Actions ─────────────────────────────────────────────────

  const handlePromote = async (member: MemberProfiles) => {
  if (!isAdmin) return;
  
  const newRole = member.role === 'admin' ? 'member' : 'admin';
  const label   = newRole === 'admin' ? 'promover a admin' : 'remover de admin';

  Alert.alert(
    'Alterar permissão',
    `Tens a certeza que queres ${label} ${member.profiles.name}?`,
    [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Confirmar',
        onPress: async () => {
          try {
            const { error } = await supabase
              .from('family_members')
              .update({ role: newRole })
              .eq('id', member.id); 

            if (error) {
              throw error;
            }

            fetchData();
            
          } catch (err: any) {
            console.error("Erro ao atualizar permissão:", err);
            Alert.alert(
              "Erro", 
              `Não foi possível alterar a permissão: ${err.message || 'Erro desconhecido'}`
            );
          }
        }
      }
    ]
  );
};

  const handleRemoveMember = async (member: MemberProfiles) => {
    if (!isAdmin) return
    if (member.user_id === profile?.id) return

    Alert.alert(
      'Remover membro',
      `Queres remover ${member.profiles.name} da família?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Remover',
          style: 'destructive',
          onPress: async () => {
            await supabase
              .from('family_members')
              .delete()
              .eq('id', member.id)
            fetchData()
          }
        }
      ]
    )
  }

  const handleLeaveFamily = () => {
  const myMembership = members.find(m => m.user_id === profile?.id)
  if (!myMembership) return

  const isCreator  = family?.created_by === profile?.id
  const adminCount = members.filter(m => m.role === 'admin').length

  // Criador não pode sair — tem de apagar a família ou transferir
  if (isCreator) {
    Alert.alert(
      'Não é possível sair',
      'És o criador desta família. Para sair, tens de apagar a família ou transferir a liderança para outro membro.',
      [
        { text: 'OK', style: 'cancel' },
        {
          text: 'Apagar família',
          style: 'destructive',
          onPress: handleDeleteFamily
        }
      ]
    )
    return
  }

  // Admin sem outros admins — tem de promover alguém antes
  if (myMembership.role === 'admin' && adminCount === 1 && members.length > 1) {
    Alert.alert(
      'Não é possível sair',
      'És o único administrador. Promove outro membro a admin antes de saíres.',
      [{ text: 'OK' }]
    )
    return
  }

  // Membro normal ou admin convidado (não criador) — pode sair
  Alert.alert(
    'Sair da família',
    'Tens a certeza que queres sair desta família?',
    [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Sair',
        style: 'destructive',
        onPress: async () => {
          await supabase
            .from('family_members')
            .delete()
            .eq('id', myMembership.id)

          await refreshFamily()
          router.replace('/(auth)/setup-family')
        }
      }
    ]
  )
}

  const handleDeleteFamily = () => {
    if (!isAdmin) return
    Alert.alert(
      'Apagar família',
      'Esta ação remove todos os membros e dados da família. Não pode ser desfeita.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Apagar',
          style: 'destructive',
          onPress: async () => {
            await supabase.from('families').delete().eq('id', familyId!)
            await refreshFamily()
            router.replace('/(auth)/setup-family')
          }
        }
      ]
    )
  }

  // ── Loading ─────────────────────────────────────────────────

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F0F4F8' }}>
        <ActivityIndicator size="large" color="#005da7" />
      </View>
    )
  }

  // ── Render ──────────────────────────────────────────────────

  return (
    <FamilyPage family={family} formatJoinedAt={formatJoinedAt} getMemberRoleLabel={getMemberRoleLabel} onDeleteFamily={handleDeleteFamily} id={profile?.id!} isAdmin={isAdmin} members={members} onLeaveFamily={handleLeaveFamily} onPromote={handlePromote} onRemoveMember={handleRemoveMember} />
  )
}

