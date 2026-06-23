// app/(auth)/reset-password.tsx
import { recoveryStore } from '@/src/lib/recoveryStore'
import { router, useLocalSearchParams } from 'expo-router'
import { CheckCircle, Eye, EyeOff, Lock } from 'lucide-react-native'
import { useEffect, useRef, useState } from 'react'
import {
  ActivityIndicator, Alert,
  SafeAreaView,
  StyleSheet,
  Text, TextInput, TouchableOpacity,
  View
} from 'react-native'
import { supabase } from '../../src/lib/supabase'

export default function ResetPasswordPage() {
  const { recoveryUrl } = useLocalSearchParams<{ recoveryUrl?: string }>()
  const [password, setPassword]         = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading]           = useState(false)
  const [sessionReady, setSessionReady]       = useState(false)
  const [done, setDone]                 = useState(false)
  const urlProcessed = useRef(false)

useEffect(() => {
  if (urlProcessed.current) return  // ← já processou
    urlProcessed.current = true
  // Tenta primeiro o parâmetro, depois o store
  const urlFromParams = recoveryUrl ? decodeURIComponent(recoveryUrl) : null
  const urlFromStore  = recoveryStore.get()
  const url           = urlFromParams ?? urlFromStore

  if (!url) {
    // Aguarda 2 segundos antes de mostrar erro
    // (o store pode ainda não ter sido preenchido)
    const timeout = setTimeout(() => {
      const urlRetry = recoveryStore.get()
      if (!urlRetry) {
        Alert.alert(
          'Link não encontrado',
          'Abre o link diretamente do email.',
          [{ text: 'OK', onPress: () => router.replace('/(auth)/forgot-password') }]
        )
      } else {
        recoveryStore.clear()
        handleDeepLink(urlRetry)
      }
    }, 2000)
    return () => clearTimeout(timeout)
  }

  recoveryStore.clear()
  handleDeepLink(url)
}, [])

  const handleDeepLink = async (url: string) => {
    const fragment = url.split('#')[1]
    if (!fragment) {
      console.log('Sem fragmento na URL')
      return
    }

    const params: Record<string, string> = {}
    fragment.split('&').forEach(pair => {
      const [key, value] = pair.split('=')
      if (key && value) params[key] = decodeURIComponent(value)
    })

    console.log('Params do reset:', params)

    const { access_token, refresh_token, type } = params

    if (type !== 'recovery' || !access_token || !refresh_token) {
      console.log('Tipo inválido ou tokens em falta')
      return
    }

    const { error } = await supabase.auth.setSession({
      access_token,
      refresh_token
    })

    if (error) {
      console.log('Erro setSession:', error.message)
      const isExpired =
        error.message.includes('expired') ||
        error.message.includes('invalid') ||
        error.message.includes('JWT')

      Alert.alert(
        isExpired ? 'Link expirado' : 'Erro',
        isExpired
          ? 'Este link já expirou. Os links são válidos por 1 hora.'
          : error.message,
        [{ text: 'Solicitar novo link', onPress: () => router.replace('/(auth)/forgot-password') }]
      )
      return
    }

    console.log('Sessão de recovery ativa')
    setSessionReady(true)
  }

  const handleReset = async () => {
    if (!sessionReady) return
    if (!password.trim() || password.length < 8) {
      Alert.alert('Senha', 'A senha deve ter pelo menos 8 caracteres.')
      return
    }
    if (password !== confirmPassword) {
      Alert.alert('Senha', 'As senhas não coincidem.')
      return
    }

    setLoading(true)
    const { error } = await supabase.auth.updateUser({ password })
    setLoading(false)

    if (error) {
      Alert.alert('Erro', error.message)
      return
    }

    setDone(true)
    await supabase.auth.signOut()
    setTimeout(() => router.replace('/(auth)/login'), 2000)
  }

  if (!sessionReady && !done) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12, backgroundColor: '#F0F4F8' }}>
        <ActivityIndicator size="large" color="#005da7" />
        <Text style={{ color: '#94A3B8', fontSize: 14 }}>A verificar o link...</Text>
      </View>
    )
  }

  if (done) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12, backgroundColor: '#F0F4F8' }}>
        <View style={{ width: 88, height: 88, borderRadius: 44, backgroundColor: '#D1FAE5', alignItems: 'center', justifyContent: 'center' }}>
          <CheckCircle size={48} color="#10B981" />
        </View>
        <Text style={{ fontSize: 22, fontWeight: '700', color: '#111827' }}>Senha atualizada!</Text>
        <Text style={{ fontSize: 14, color: '#6B7280' }}>A redirecionar...</Text>
      </View>
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconBox}>
          <Lock size={32} color="#005da7" />
        </View>

        <Text style={styles.title}>Nova Senha</Text>
        <Text style={styles.subtitle}>
          Escolhe uma senha segura com pelo menos 8 caracteres.
        </Text>

        {/* Nova senha */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>NOVA SENHA</Text>
          <View style={styles.inputWrapper}>
            <Lock size={18} color="#94A3B8" strokeWidth={1.8} />
            <TextInput
              style={styles.input}
              placeholder="Mínimo 8 caracteres"
              placeholderTextColor="#CBD5E1"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              autoFocus
            />
            <TouchableOpacity onPress={() => setShowPassword(p => !p)}>
              {showPassword
                ? <EyeOff size={18} color="#94A3B8" />
                : <Eye size={18} color="#94A3B8" />
              }
            </TouchableOpacity>
          </View>
        </View>

        {/* Confirmar senha */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>CONFIRMAR SENHA</Text>
          <View style={[
            styles.inputWrapper,
            confirmPassword.length > 0 && password !== confirmPassword && { borderColor: '#FCA5A5' }
          ]}>
            <Lock size={18} color="#94A3B8" strokeWidth={1.8} />
            <TextInput
              style={styles.input}
              placeholder="Repete a senha"
              placeholderTextColor="#CBD5E1"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry={!showPassword}
              returnKeyType="done"
              onSubmitEditing={handleReset}
            />
            {confirmPassword.length > 0 && password === confirmPassword && (
              <CheckCircle size={18} color="#10B981" />
            )}
          </View>
          {confirmPassword.length > 0 && password !== confirmPassword && (
            <Text style={styles.errorText}>As senhas não coincidem</Text>
          )}
        </View>

        {/* Botão */}
        <TouchableOpacity
          style={[styles.saveButton, loading && { opacity: 0.7 }]}
          onPress={handleReset}
          disabled={loading}
          activeOpacity={0.85}
        >
          {loading
            ? <ActivityIndicator color="#fff" />
            : <Text style={styles.saveButtonText}>Definir nova senha</Text>
          }
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container:    { flex: 1, backgroundColor: '#F0F4F8' },
  content:      { flex: 1, padding: 24, gap: 20, },
  iconBox:      { width: 72, height: 72, borderRadius: 20, backgroundColor: '#EFF6FF', alignItems: 'center', justifyContent: 'center', alignSelf: 'flex-start' },
  title:        { fontSize: 26, fontWeight: '800', color: '#111827' },
  subtitle:     { fontSize: 15, color: '#6B7280', lineHeight: 22 },
  inputGroup:   { gap: 8 },
  label:        { fontSize: 11, fontWeight: '700', color: '#94A3B8', letterSpacing: 1 },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: '#fff', borderRadius: 14, paddingHorizontal: 16, height: 54, borderWidth: 1, borderColor: '#F1F5F9' },
  input:        { flex: 1, fontSize: 15, color: '#111827' },
  errorText:    { fontSize: 12, color: '#EF4444', fontWeight: '500' },
  saveButton:   { backgroundColor: '#005da7', height: 58, borderRadius: 16, alignItems: 'center', justifyContent: 'center', shadowColor: '#005da7', shadowOpacity: 0.35, shadowRadius: 10, shadowOffset: { width: 0, height: 5 }, elevation: 6 },
  saveButtonText: { color: '#fff', fontSize: 17, fontWeight: '700' },
})