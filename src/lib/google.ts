// src/lib/google.ts
import { GoogleSignin } from '@react-native-google-signin/google-signin'

export const configureGoogle = () => {
  GoogleSignin.configure({
    webClientId: '844234509473-fm9eisii9u2fjjrolmfe058h7k0cf97i.apps.googleusercontent.com',
    scopes: ['profile', 'email'],
  })
}