import { router } from 'expo-router'
import { CheckCircle } from 'lucide-react-native'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function PasswordSubmittedPage({email, setEmail, setSubmitted}:{setSubmitted: (v: boolean) => void, setEmail: (v: string) => void, email: string}) {
  return (
    <SafeAreaView style={styles.container}>
        <View style={styles.successContainer}>
          <View style={styles.successIcon}>
            <CheckCircle size={48} color="#10B981" />
          </View>
          <Text style={styles.successTitle}>Email enviado!</Text>
          <Text style={styles.successSubtitle}>
            Enviámos um link para {email}. Verifica a tua caixa de entrada e segue as instruções.
          </Text>
          <TouchableOpacity
            style={styles.backToLoginButton}
            onPress={() => router.replace('/(auth)/login')}
            activeOpacity={0.85}
          >
            <Text style={styles.backToLoginText}>Voltar ao Login</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.resendButton}
            onPress={() => {
              setSubmitted(false)
              setEmail('')
            }}
          >
            <Text style={styles.resendText}>Reenviar para outro email</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
  )
}

const styles = StyleSheet.create({
    
  container: { flex: 1, backgroundColor: '#F0F4F8' },
      
  successContainer:    { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 32, gap: 16 },
  successIcon:         { width: 88, height: 88, borderRadius: 44, backgroundColor: '#D1FAE5', alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  successTitle:        { fontSize: 26, fontWeight: '800', color: '#111827' },
  successSubtitle:     { fontSize: 15, color: '#6B7280', textAlign: 'center', lineHeight: 22 },
  backToLoginButton:   { width: '100%', backgroundColor: '#005da7', height: 58, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginTop: 8 },
  backToLoginText:     { color: '#fff', fontSize: 17, fontWeight: '700' },
  resendButton:        { paddingVertical: 8 },
  resendText:          { fontSize: 14, color: '#005da7', fontWeight: '600' },
})