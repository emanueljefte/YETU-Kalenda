// src/lib/auth.ts
import { supabase } from './supabase'

type RegisterParams = {
  name: string
  email: string
  password: string
  avatar_url: string
  member_role: 'pai' | 'mae' | 'filho' | 'filha' | 'outro'
  custom_role?: string  // só quando memberRole = 'outro'
}

type UpdateProfileParams = {
  name?: string
  avatar_url?: string
  member_role?: 'pai' | 'mae' | 'filho' | 'filha' | 'outro'
  custom_role?: string
}

// src/lib/auth.ts
export const register = async ({ avatar_url, name, email, password, member_role, custom_role }: RegisterParams) => {
  // 1. Cria o utilizador
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        name,
        avatar_url: avatar_url ?? null,
        member_role: member_role,
        custom_role: custom_role ?? null
      }
    }
  })

  if (error) return { success: false, msg: error.message }
  if (!data.user) return { success: false, msg: 'Utilizador não criado' }

  // 2. Cria o perfil manualmente — não depende do trigger
  const { error: profileError } = await supabase
    .from('profiles')
    .upsert({
      id:          data.user.id,
      name,
      email,
      avatar_url:  avatar_url ?? null,
      member_role: member_role ?? null,
      custom_role: custom_role ?? null
    })

  if (profileError) return { success: false, msg: profileError.message }

  return { success: true, data }
}

export const login = async (email: string, password: string) => {
  console.log(email, password);
  
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  })

  if (error) return { success: false, msg: error.message }
  return { success: true, data }
}

export const updateProfile = async (userId: string, params: UpdateProfileParams) => {
  const { error } = await supabase
    .from('profiles')
    .update(params)
    .eq('id', userId)

  if (error) return { success: false, msg: error.message }
  return { success: true }
}

export const logout = async () => {
  const { error } = await supabase.auth.signOut()
  if (error) return { success: false, msg: error.message }
  return { success: true }
}

export const forgotPassword = async (email: string) => {
  const { error } = await supabase.auth.resetPasswordForEmail(email.trim().toLowerCase(), {
    redirectTo: 'agendafamiliar://reset-password'  // deep link pro app
  })

  if (error) return { success: false, msg: error.message }
  return { success: true }
}

// Após o utilizador clicar no link do email e ser redirecionado pro app
export const updatePassword = async (newPassword: string) => {
  const { error } = await supabase.auth.updateUser({
    password: newPassword
  })

  if (error) return { success: false, msg: error.message }
  return { success: true }
}