import AsyncStorage from "@react-native-async-storage/async-storage"
import { createClient } from '@supabase/supabase-js'
import { AppState } from "react-native"
import 'react-native-url-polyfill/auto'
import { Database } from "../types/database.types"

const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL!
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!
const SUPABASE_KEY = process.env.EXPO_PUBLIC_SUPABASE_KEY!

export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_KEY, {
    auth: {
        storage: AsyncStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false
    }
})

AppState.addEventListener('change', (state) => {
    if (state === 'active') {
        supabase.auth.startAutoRefresh()
    } else {
        supabase.auth.stopAutoRefresh()
    }
})

// Chama isto uma vez para limpar tokens inválidos
export const clearAuthStorage = async () => {
  const keys = await AsyncStorage.getAllKeys()
  const authKeys = keys.filter(k => k.includes('supabase'))
  await AsyncStorage.multiRemove(authKeys)
}