// src/hooks/useGoogleAuth.ts
import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin'
import { supabase } from '../lib/supabase'

export function useGoogleAuth() {
  const signInWithGoogle = async () => {
  try {
    await GoogleSignin.hasPlayServices()
    await GoogleSignin.signIn()

    const { idToken } = await GoogleSignin.getTokens()
    if (!idToken) throw new Error('Token do Google não encontrado')

    const { data, error } = await supabase.auth.signInWithIdToken({
      provider: 'google',
      token: idToken,
    })

    if (error) throw error
    if (!data.user) throw new Error('Utilizador não encontrado')

    // Verifica se o profile já existe
    const { data: existingProfile } = await supabase
      .from('profiles')
      .select('id')
      .eq('id', data.user.id)
      .single()

    // Se não existe, cria
    if (!existingProfile) {
      const meta = data.user.user_metadata

      const { error: profileError } = await supabase
        .from('profiles')
        .upsert({
          id:         data.user.id,
          name:       meta.full_name ?? meta.name ?? data.user.email?.split('@')[0],
          email:      data.user.email!,
          avatar_url: meta.picture ?? meta.avatar_url ?? null,
        })

      if (profileError) throw profileError
    }

    return { success: true, data }

  } catch (error: any) {
    if (error.code === statusCodes.SIGN_IN_CANCELLED) {
      return { success: false, msg: 'Login cancelado' }
    }
    if (error.code === statusCodes.IN_PROGRESS) {
      return { success: false, msg: 'Login já em progresso' }
    }
    if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
      return { success: false, msg: 'Google Play Services indisponível' }
    }

    return { success: false, msg: error.message }
  }
}

  const signOutGoogle = async () => {
    await GoogleSignin.signOut()
    await supabase.auth.signOut()
  }

  return { signInWithGoogle, signOutGoogle }
}