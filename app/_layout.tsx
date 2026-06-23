import Loading from '@/src/components/ui/Loading'
import { recoveryStore } from '@/src/lib/recoveryStore'
import { ThemeProvider } from '@/src/providers/ThemeContext'
import * as Linking from 'expo-linking'
import { Slot, router, useSegments } from 'expo-router'
import { useEffect, useRef } from 'react'
import { Alert } from 'react-native'
import 'react-native-url-polyfill/auto'
import { usePushToken } from '../src/hooks/usePushToken'
import { configureGoogle } from '../src/lib/google'
import { AuthProvider, useAuth } from '../src/providers/AuthContext'

configureGoogle()

function RootLayout() {
  usePushToken()

  const {
    session, loading, profile, profileLoading,
    familyId, familyLoading, isProfileComplete,
    pendingInvite, isRecoverySession,
    clearPendingInvite, isRecoveryRef
  } = useAuth()

  const segments             = useSegments()
  const isNavigating         = useRef(false)
  const pendingInviteToken   = useRef<string | null>(null)

  const isReady    = !loading && !profileLoading && !familyLoading
  const currentPath = segments.join('/')

  // ── 1. Deep link ────────────────────────────────────────────

  useEffect(() => {
    // App fechada — URL inicial
    Linking.getInitialURL().then(url => {
      if (!url) return
      console.log('Initial URL:', url)
      handleIncomingUrl(url)
    })

    // App em background
    const sub = Linking.addEventListener('url', ({ url }) => {
      console.log('URL recebida:', url)
      handleIncomingUrl(url)
    })

    return () => sub.remove()
  }, [session])

  const handleIncomingUrl = (url: string) => {
    if (url.includes('type=recovery')) {
    console.log('Recovery URL guardada no store:', url)
    recoveryStore.set(url)  
    router.push('/(auth)/reset-password')
    return
  }

    // Convite
    const { queryParams } = Linking.parse(url)
    if (queryParams?.token) {
      const token = queryParams.token as string
      if (session) {
        router.push({ pathname: '/(auth)/accept-invite', params: { token } })
      } else {
        pendingInviteToken.current = token
      }
    }
  }

  // ── 2. Alert de convite pendente ────────────────────────────

  useEffect(() => {
    if (!pendingInvite || !isReady || !session) return

    const inviterName = (pendingInvite.profiles as any)?.name ?? 'Alguém'
    const familyName  = (pendingInvite.families as any)?.name ?? 'uma família'

    Alert.alert(
      '📅 Convite pendente',
      `${inviterName} convidou-te para a família "${familyName}". Queres aceitar?`,
      [
        { text: 'Recusar', style: 'destructive', onPress: clearPendingInvite },
        {
          text: 'Aceitar',
          onPress: () => {
            clearPendingInvite()
            router.push({
              pathname: '/(auth)/accept-invite',
              params: { token: pendingInvite.token }
            })
          }
        }
      ]
    )
  }, [pendingInvite, isReady, session])

  // ── 3. Lógica de navegação ───────────────────────────────────

  useEffect(() => {
    if (!isReady) return
    if (isNavigating.current) return

    
    const inAuth           = currentPath.startsWith('(auth)')
    const inTabs           = currentPath.startsWith('(tabs)')
    const inResetPassword  = currentPath.includes('reset-password')
    const inSetupFamily    = currentPath.includes('setup-family')
    const inCompleteProfile= currentPath.includes('complete-profile')
    const inAcceptInvite   = currentPath.includes('accept-invite')

    const navigate = (path: any) => {
      isNavigating.current = true
      router.replace(path)
      setTimeout(() => { isNavigating.current = false }, 500)
    }
    
    if (isRecoveryRef.current || isRecoverySession) {
    console.log('Recovery session — bloqueando navegação')
    const inResetPassword = currentPath.includes('reset-password')
    if (!inResetPassword) {
      navigate('/(auth)/reset-password')
    }
    return
  }
    // Recovery → não interfere
    if (isRecoverySession || inResetPassword) return

    // Sem sessão → login
    if (!session) {
      if (!inAuth) navigate('/(auth)/login')
      return
    }

    // Token de convite pendente
    if (pendingInviteToken.current && !inAcceptInvite) {
      const token = pendingInviteToken.current
      pendingInviteToken.current = null
      navigate({ pathname: '/(auth)/accept-invite', params: { token } })
      return
    }

    if (inAcceptInvite) return

    // Sem profile
    if (!profile) {
      if (!inAuth) navigate('/(auth)/login')
      return
    }

    // Profile incompleto
    if (!isProfileComplete && !inCompleteProfile) {
      navigate('/(auth)/complete-profile')
      return
    }

    // Convite pendente sem família
    if (pendingInvite && !familyId && !inAcceptInvite) {
      navigate({ pathname: '/(auth)/accept-invite', params: { token: pendingInvite.token } })
      return
    }

    // Sem família
    if (!familyId && !inSetupFamily) {
      navigate('/(auth)/setup-family')
      return
    }

    // Tudo ok → tabs
    if (isProfileComplete && familyId && inAuth) {
      navigate('/(tabs)')
      return
    }

  }, [isReady, session, profile?.id, familyId, isProfileComplete,
      currentPath, pendingInvite, isRecoverySession])

  // Loading
  if (!isReady) {
    return (
      <Loading />
    )
  }

  return <Slot />
}

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
      <RootLayout />
      </ThemeProvider>
    </AuthProvider>
  )
}