import Loading from '@/src/components/ui/Loading'
import * as Linking from 'expo-linking'
import { router } from 'expo-router'
import { useEffect, useRef } from 'react'
import { useAuth } from '../src/providers/AuthContext'

export default function Index() {
  const {
    session, loading, profile, profileLoading,
    familyId, familyLoading, isProfileComplete,
    pendingInvite, isRecoverySession,
  } = useAuth()

  const pendingInviteToken = useRef<string | null>(null)
  const isNavigating       = useRef(false)

  const isReady = !loading && !profileLoading && !familyLoading

  // ── Deep link ──────────────────────────────────────────────

  useEffect(() => {
    Linking.getInitialURL().then(url => {
      if (!url) return
      const { queryParams } = Linking.parse(url)
      if (queryParams?.token) {
        pendingInviteToken.current = queryParams.token as string
      }
    })

    const sub = Linking.addEventListener('url', ({ url }) => {
      console.log('URL recebida:', url)
      const { queryParams } = Linking.parse(url)

      if (queryParams?.token) {
        const token = queryParams.token as string
        if (session) {
          router.push({ pathname: '/(auth)/accept-invite', params: { token } })
        } else {
          pendingInviteToken.current = token
        }
        return
      }

      if (url.includes('type=recovery')) {
        router.push({
          pathname: '/(auth)/reset-password',
          params: { recoveryUrl: encodeURIComponent(url) }
        })
        return
      }
    })

    return () => sub.remove()
  }, [session])

  // ── Navegação ──────────────────────────────────────────────

  useEffect(() => {
    if (!isReady) return
    if (isNavigating.current) return

    const navigate = (path: any) => {
      isNavigating.current = true
      router.replace(path)
      setTimeout(() => { isNavigating.current = false }, 500)
    }

    // Recovery session → reset-password
    if (isRecoverySession) {
      navigate('/(auth)/reset-password')
      return
    }

    // Sem sessão → login
    if (!session) {
      navigate('/(auth)/login')
      return
    }

    // Sem profile → login
    if (!profile && !profileLoading) {
      navigate('/(auth)/login')
      return
    }

    // Token de convite pendente
    if (pendingInviteToken.current) {
      const token = pendingInviteToken.current
      pendingInviteToken.current = null
      navigate({ pathname: '/(auth)/accept-invite', params: { token } })
      return
    }

    // Profile incompleto
    if (!isProfileComplete) {
      navigate('/(auth)/complete-profile')
      return
    }

    // Convite pendente sem família
    if (pendingInvite && !familyId) {
      navigate({ pathname: '/(auth)/accept-invite', params: { token: pendingInvite.token } })
      return
    }

    // Sem família
    if (!familyId) {
      navigate('/(auth)/setup-family')
      return
    }

    // Tudo ok → tabs
    navigate('/(tabs)')

  }, [isReady, session, profile?.id, familyId, isProfileComplete, isRecoverySession, pendingInvite])

  // Loading
  return (
    <Loading />
  )
}