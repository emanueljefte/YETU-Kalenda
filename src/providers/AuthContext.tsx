// src/context/AuthContext.tsx
import { Session } from '@supabase/supabase-js'
import { createContext, RefObject, useContext, useEffect, useMemo, useRef, useState } from 'react'

import { checkPendingInvite } from '../lib/family'
import { recoveryStore } from '../lib/recoveryStore'
import { clearAuthStorage, supabase } from '../lib/supabase'
import { Family } from '../types/family.types'
import { Profile } from '../types/profile.types'

type PendingInvite = {
  token: string
  families: { name: string }
  profiles: { name: string }
} | null

type AuthContextType = {
  session: Session | null
  profile: Profile | null
  familyId: string | null
  families: Family[]
  loading: boolean
  profileLoading: boolean
  familyLoading: boolean
  isProfileComplete: boolean
  isRecoverySession: boolean
  isRecoveryRef: RefObject<boolean>
  pendingInvite: PendingInvite
  switchFamily: (id: string) => void
  clearPendingInvite: () => void
  logoutProfile: () => Promise<void>
  refreshProfile: () => Promise<void>
  refreshFamily: () => Promise<void>
}

const AuthContext = createContext<AuthContextType>({
  session: null,
  profile: null,
  loading: true,
  familyId: null,
  families: [],
  profileLoading: true,
  familyLoading: true,
  isProfileComplete: false,
  pendingInvite: null,
  isRecoverySession: true,
  isRecoveryRef: {current: false},
  switchFamily: (id: string) => {},
  clearPendingInvite: () => {},
  logoutProfile: async () => {},
  refreshProfile: async () => {},
  refreshFamily: async () => {}
})

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  const [familyLoading, setFamilyLoading] = useState(false)
  const [familyId, setFamilyId] = useState<string | null>(null)
  const [families, setFamilies] = useState<Family[]>([])
  const [profileLoading, setProfileLoading] = useState(false)
  const [pendingInvite, setPendingInvite] = useState<PendingInvite>(null)
  const [isRecoverySession, setIsRecoverySession] = useState(false)
  const isRecoveryRef = useRef<boolean>(false)
  const inviteChannelRef = useRef<any>(null)
  const clearPendingInvite = () => setPendingInvite(null)
  
  // Busca o perfil do utilizador logado
const fetchProfile = async (userId: string, retries = 5) => {
  if (isRecoveryRef.current) {
    console.log('Recovery session — não busca profile')
    return
  }

  setProfileLoading(true)

  for (let i = 0; i < retries; i++) {
    if (isRecoveryRef.current) {
      // Recovery chegou durante o retry — para
      setProfileLoading(false)
      return
    }

    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single()

    if (data) {
      setProfile(data)
      await fetchFamilyId(userId)  

      if (data.email) {
        const invite = await checkPendingInvite(data.email)
        if (invite?.token && invite?.families && invite?.profiles) {
          setPendingInvite(invite)
        }

        subscribeToInvites(data.email)
      }

      setProfileLoading(false)
      return
    }

    await new Promise(resolve => setTimeout(resolve, 800))
  }

  setProfile(null)
  setProfileLoading(false)
}

const subscribeToInvites = (email: string) => {
  if (inviteChannelRef.current) {
    supabase.removeChannel(inviteChannelRef.current)
  }

  const channel = supabase
    .channel(`invites:${email}`)
    .on('postgres_changes', {
      event:  'INSERT',
      schema: 'public',
      table:  'invites',
      filter: `invited_email=eq.${email}`
    }, async (payload) => {
      console.log('Novo convite recebido:', payload.new)

      const invite = payload.new as any

      // Verifica se é válido e pendente
      if (invite.status !== 'pending') return
      if (new Date(invite.expires_at) < new Date()) return

      // Busca os dados da família e do convidante
      const { data } = await (supabase.rpc as any)('get_pending_invite', {
        user_email: email
      })

      if (data) {
        setPendingInvite(data)
      }
    })
    .subscribe(status => console.log('Invites channel:', status))

  return inviteChannelRef.current = channel
}

const refreshFamily = async () => {
  const userId = profile?.id ?? session?.user.id
  if (!userId) return
  await fetchFamilyId(userId)
}

const fetchFamilyId = async (userId: string) => {
  setFamilyLoading(true)

  const { data } = await supabase
    .from('family_members')
    .select(`
      role,
      families ( id, name, created_by, color, emoji )  
    `)
    .eq('user_id', userId)

  if (data && data.length > 0) {
    const mapped: Family[] = data.map(d => ({
      id:         (d.families as any).id,
      name:       (d.families as any).name,
      created_by: (d.families as any).created_by,
      role:       d.role as 'admin' | 'member',
      color:      (d.families as any).color ?? '#F97316',  // ← inclui color
      emoji:      (d.families as any).emoji ?? '👨‍👩‍👧‍👦',
    }))

    setFamilies(mapped)
    setFamilyId(prev => {
      const stillExists = mapped.some(f => f.id === prev)
      return stillExists ? prev : mapped[0].id
    })
  } else {
    setFamilies([])
    setFamilyId(null)
  }

  setFamilyLoading(false)
}

const switchFamily = (id: string) => {
  setFamilyId(id)
}

const refreshProfile = async () => {
  const userId = profile?.id ?? session?.user.id
  if (!userId) return

  const { data } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single()

  if (data) setProfile(data)
}

const setRecovery = (value: boolean) => {
  isRecoveryRef.current = value
  setIsRecoverySession(value)
}

const logoutProfile = async () => {
  if (inviteChannelRef.current) {
    supabase.removeChannel(inviteChannelRef.current)
    inviteChannelRef.current = null
  }

  await supabase.auth.signOut()
  setProfile(null)
  setFamilyId(null)
  setFamilies([]) 
  setPendingInvite(null)
  setIsRecoverySession(false)
  isRecoveryRef.current = false
  // O onAuthStateChange deteta SIGNED_OUT e o _layout redireciona
}

useEffect(() => {
  supabase.auth.getSession().then(async ({ data, error }) => {
    if (error?.message.includes('Refresh Token')) {
    await clearAuthStorage()
    await supabase.auth.signOut()
    setSession(null)
    setProfile(null)
    setLoading(false)
    return
  }

  setSession(data.session)
  if (data.session) await fetchProfile(data.session.user.id)
  setLoading(false)
})

  const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
  console.log('Auth event:', event)

  if (event === 'SIGNED_OUT') {
    setRecovery(false)
    setSession(null)
    setProfile(null)
    setFamilyId(null)
    setFamilies([])
    return
  }

  if (event === 'TOKEN_REFRESHED' && !session) {
    setSession(null)
    setProfile(null)
    return
  }

  // ← Recovery — bloqueia TUDO
  if (event === 'PASSWORD_RECOVERY') {
    console.log('PASSWORD_RECOVERY detectado')
    setRecovery(true)
    setSession(session)
    return
  }

  if ((event === 'SIGNED_IN' || event === 'INITIAL_SESSION') && recoveryStore.isRecovery()) {
    console.log('SIGNED_IN durante recovery — bloqueando navegação')
    setRecovery(true)
    setSession(session)
    return
  }

  setRecovery(false)
  setSession(session)
  if (session) fetchProfile(session.user.id)
  else setProfile(null)
})

  return () => listener.subscription.unsubscribe()
}, [])

  const isProfileComplete = useMemo(() => {
  return !!profile?.member_role  // só verifica o campo obrigatório
}, [profile])

  return (
    <AuthContext.Provider value={{ session, profile, familyId, families, loading, isProfileComplete, profileLoading, pendingInvite, familyLoading, isRecoverySession, isRecoveryRef, logoutProfile, switchFamily, refreshProfile, refreshFamily, clearPendingInvite, }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)