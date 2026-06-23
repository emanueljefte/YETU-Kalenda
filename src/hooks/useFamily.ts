import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../providers/AuthContext'
import { Member } from '../types/member.type'

export function useFamily() {
  const { profile, familyId, families }                           = useAuth()
  const [activeFamilyId, setActiveFamilyId]   = useState<string | null>(null)
  const [members, setMembers]                 = useState<Member[]>([])
  const [loading, setLoading]                 = useState(true)  // ← true desde início

  // ── Role label ──────────────────────────────────────────────

  const roleLabel = (member: Member) => {
    const map: Record<string, string> = {
      pai:   'Pai',
      mae:   'Mãe',
      filho: 'Filho',
      filha: 'Filha',
      outro: member.custom_role ?? 'Outro'
    }
    return map[member.member_role ?? ''] ?? 'Membro'
  }

  // ── Fetch membros ───────────────────────────────────────────

  const fetchMembers = async (famId: string) => {
  const { data, error } = await supabase.rpc('get_family_members', {
    fam_id: famId
  })

  console.log('get_family_members:', data, error)

  if (!data) return

  const mapped: Member[] = (data as any[]).map(m => ({
    id:          m.id,
    user_id:     m.user_id,
    name:        m.name,
    email:       m.email,
    avatar_url:  m.avatar_url,
    member_role: m.member_role,
    custom_role: m.custom_role,
    role:        m.role as 'admin' | 'member',
    is_online:   false,
  }))

  console.log('membros', mapped);
  

  setMembers(mapped)
}
  // ── Effects ─────────────────────────────────────────────────

  // useEffect(() => {
  //   if (!profile?.id) {
  //     setLoading(false)
  //     return
  //   }
  //   fetchFamilies()
  // }, [profile?.id])

  useEffect(() => {
    if (!familyId || !profile?.id) {
      setMembers([])
      setLoading(false)
      return
    }
    fetchMembers(familyId)
  }, [familyId, profile?.id])

  const refetch = useCallback(() => {
    if (familyId) fetchMembers(familyId)
  }, [familyId])

// ── Return ──────────────────────────────────────────────────

  return {
    members,
    loading,
    roleLabel,
    refetch
  }
}


