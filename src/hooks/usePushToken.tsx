// src/hooks/usePushToken.ts
// import * as Device from 'expo-device'
import * as Notifications from 'expo-notifications'
import { useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../providers/AuthContext'

// Configura como as notificações aparecem quando o app está aberto
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert:  true,
    shouldPlaySound:  true,
    shouldSetBadge:   true,
    shouldShowBanner: true,  
    shouldShowList:   true,  
  }),
})

export function usePushToken() {
  const { profile } = useAuth()

  useEffect(() => {
    if (!profile?.id) return
    registerToken()
  }, [profile?.id])

  const registerToken = async () => {
    // Push só funciona em dispositivo físico
    console.log('Push token não disponível em emulador')
    // if (!Device.isDevice) {
    //   return
    // }

    // Pede permissão
    const { status: existingStatus } = await Notifications.getPermissionsAsync()
    let finalStatus = existingStatus

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync()
      finalStatus = status
    }

    if (finalStatus !== 'granted') {
      console.log('Permissão de notificações recusada')
      return
    }

    // Gera o token
    const { data: token } = await Notifications.getExpoPushTokenAsync({
      projectId: '06be5979-1de9-4ccd-9366-99ebdff66f5d' // extra.eas.projectId do app.json
    })

    console.log('Push token:', token)

    // Guarda no Supabase
    await supabase
      .from('profiles')
      .update({ push_token: token })
      .eq('id', profile!.id)
  }
}