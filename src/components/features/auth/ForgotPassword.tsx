import { useTheme } from '@/src/providers/ThemeContext'
import { ForgotPasswordProps } from '@/src/types/auth.types'
import { router } from 'expo-router'
import { ChevronLeft, Mail } from 'lucide-react-native'
import {
  ActivityIndicator,
  SafeAreaView,
  StyleSheet,
  Text, TextInput, TouchableOpacity,
  View
} from 'react-native'

export default function ForgotPasswordPage({email, loading, onSend, setEmail} : ForgotPasswordProps) {
  const {theme} = useTheme()
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.canGoBack() ? router.back() : router.replace('/(auth)/login')}
        >
          <ChevronLeft size={24} color={theme.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {/* Ícone */}
        <View style={styles.iconBox}>
          <Mail size={32} color={theme.primary} />
        </View>

        {/* Títulos */}
        <Text style={styles.title}>Esqueceste a senha?</Text>
        <Text style={styles.subtitle}>
          Sem problema. Insere o teu e-mail e enviamos um link para criares uma nova senha.
        </Text>

        {/* Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>E-MAIL</Text>
          <View style={styles.inputWrapper}>
            <Mail size={18} color="#94A3B8" strokeWidth={1.8} />
            <TextInput
              style={styles.input}
              placeholder="exemplo@familia.com"
              placeholderTextColor="#CBD5E1"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoFocus
              returnKeyType="send"
              onSubmitEditing={onSend}
            />
          </View>
        </View>

        {/* Botão */}
        <TouchableOpacity
          style={[styles.sendButton, {backgroundColor: theme.primary}, (!email.trim() || loading) && { opacity: 0.6 }]}
          onPress={onSend}
          disabled={!email.trim() || loading}
          activeOpacity={0.85}
        >
          {loading
            ? <ActivityIndicator color={theme.primaryAlpha} />
            : <Text style={styles.sendButtonText}>Enviar link de recuperação</Text>
          }
        </TouchableOpacity>

        {/* Link de volta */}
        <TouchableOpacity
          style={styles.loginRow}
          onPress={() => router.canGoBack() ? router.back() : router.replace('/(auth)/login')}
        >
          <Text style={styles.loginText}>Lembrei-me da senha. </Text>
          <Text style={[styles.loginLink, {color: theme.primary}]}>Entrar</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F4F8' },

  // Header
  header:     { padding: 16, paddingTop: 20 },
  backButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#EFF6FF', alignItems: 'center', justifyContent: 'center' },

  // Content
  content: { flex: 1, padding: 24, gap: 20,  },

  // Ícone
  iconBox: { width: 72, height: 72, borderRadius: 20, backgroundColor: '#EFF6FF', alignItems: 'center', justifyContent: 'center', alignSelf: 'flex-start' },

  // Títulos
  title:    { fontSize: 26, fontWeight: '800', color: '#111827' },
  subtitle: { fontSize: 15, color: '#6B7280', lineHeight: 22 },

  // Input
  inputGroup:   { gap: 8 },
  label:        { fontSize: 11, fontWeight: '700', color: '#94A3B8', letterSpacing: 1 },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: '#fff', borderRadius: 14, paddingHorizontal: 16, height: 54, borderWidth: 1, borderColor: '#F1F5F9' },
  input:        { flex: 1, fontSize: 15, color: '#111827' },

  // Botão
  sendButton:     { height: 58, borderRadius: 16, alignItems: 'center', justifyContent: 'center', shadowColor: '#005da7', shadowOpacity: 0.35, shadowRadius: 10, shadowOffset: { width: 0, height: 5 }, elevation: 6 },
  sendButtonText: { color: '#fff', fontSize: 17, fontWeight: '700' },

  // Link
  loginRow:  { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  loginText: { fontSize: 14, color: '#6B7280' },
  loginLink: { fontSize: 14, fontWeight: '700', },
})