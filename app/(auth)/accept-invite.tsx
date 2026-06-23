import AcceptInvitePage from "@/src/components/features/auth/AcceptInvite"
import { supabase } from "@/src/lib/supabase"
import { useAuth } from "@/src/providers/AuthContext"
import { router, useLocalSearchParams } from "expo-router"
import { useEffect, useState } from "react"

export default function Index() {
  const { token } = useLocalSearchParams<{ token: string }>()
  const { session, loading, refreshFamily } = useAuth()
  const [result, setResult]   = useState<'success' | 'error' | null>(null)
  const [processing, setProcessing]   = useState(false)


  useEffect(() => {
    console.log('loading:', loading)
    console.log('token recebido:', token)
    console.log('session:', !!session)

    if (loading) return

    if (!session) {
      router.replace({ pathname: '/(auth)/login', params: { pendingInvite: token } })
      return
    }

    acceptInvite()
  }, [session, token, loading])

  const acceptInvite = async () => {
    setProcessing(true)

    const { data, error } = await supabase.rpc('accept_invite', {
      invite_token: token
    })

    setProcessing(false)
    console.log('rpc resultado:', data, error)

    const result = data as { success: boolean; family_id?: string; msg?: string } | null

    if (error || !result?.success) {
      setResult('error')
      return
    }

    await refreshFamily()
    setResult('success')
    setTimeout(() => router.replace('/(tabs)'), 1500)
  }

  return (
    <AcceptInvitePage loading={loading} processing={processing} result={result} />
  )
}