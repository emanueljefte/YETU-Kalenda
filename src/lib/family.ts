import { supabase } from './supabase'

export const createFamily = async (familyName: string, color: string = '#F97316') => {
  const { data, error } = await supabase.rpc('create_family', {
    family_name:  familyName,
    family_color: color,
  })

  if (error) return { success: false, msg: error.message }

  const result = data as { success: boolean; family_id?: string; msg?: string }

  if (!result.success) return { success: false, msg: result.msg }

  return { success: true, familyId: result.family_id }
}

export const checkPendingInvite = async (email: string) => {
  const { data, error } = await supabase.rpc('get_pending_invite', {
    user_email: email.toLowerCase()
  })

  console.log('checkPendingInvite:', data, error)

  if (!data) return null

  // data já vem no formato correto da função SQL
  return data as {
    token:    string
    families: { name: string }
    profiles: { name: string }
  }
}