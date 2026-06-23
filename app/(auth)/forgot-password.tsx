import ForgotPasswordPage from '@/src/components/features/auth/ForgotPassword'
import PasswordSubmittedPage from '@/src/components/ui/PasswordSubmitted'
import { useState } from 'react'
import { Alert } from 'react-native'
import { supabase } from '../../src/lib/supabase'

export default function Index() {
  const [email, setEmail]       = useState('')
  const [loading, setLoading]   = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSend = async () => {
    if (!email.trim()) {
      Alert.alert('Email', 'Insere o teu e-mail.')
      return
    }

    setLoading(true)

    const { error } = await supabase.auth.resetPasswordForEmail(
      email.trim().toLowerCase(),
      {
        redirectTo: 'agendafamiliar://reset-password'
      }
    )

    setLoading(false)

    if (error) {
      Alert.alert('Erro', error.message)
      return
    }

    setSubmitted(true)
  }

  // ── Sucesso ─────────────────────────────────────────────────

  if (submitted) {
    return (
      <PasswordSubmittedPage email={email} setEmail={setEmail} setSubmitted={setSubmitted} />
    )
  }

  // ── Render ──────────────────────────────────────────────────

  return (
    <ForgotPasswordPage email={email} loading={loading} onSend={handleSend} setEmail={setEmail} />
  )
}

