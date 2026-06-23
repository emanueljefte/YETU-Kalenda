import { useTheme } from '@/src/providers/ThemeContext';
import { LoginProps } from '@/src/types/auth.types';
import { router } from 'expo-router';
import { Lock, Mail } from 'lucide-react-native';
import { RefObject } from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView, StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import FieldInput from '../../ui/FieldInput';

export default function LoginPage({emailRef, onChange, email, password, errors, onLogin, onGoogleLogin, passwordRef, loading, loadingGoogle, pendingInvite} : LoginProps) {
  const {theme} = useTheme()
  return (
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* ── Logo + título ── */}
        <View style={styles.hero}>
          <View style={styles.logoBox}>
            <Image source={require('@/assets/images/android-icon-foreground.png')} resizeMode='contain' style={{width: 170, height: 170}} />
          </View>
          <Text style={styles.heroTitle}>Bem-vindo de volta</Text>
          <Text style={styles.heroSubtitle}>Acesse sua agenda familiar</Text>
        </View>
  
        {/* ── Card do formulário ── */}
        <View style={styles.card}>
  
          {/* E-mail */}
          <Text style={styles.label }>E-MAIL</Text>
          <FieldInput
            Icon={Mail}
            inputRef={emailRef as RefObject<TextInput>}
            onChangeText={onChange('email')}
            placeholder="seu@email.com"
            value={email as string}
            error={errors.email}
            KeyboardType="email-address"
            autoCapitalize="none"
            returnKeyType="next"
            onSubmitEditing={() => passwordRef.current?.focus()}
          />
  
          {/* Senha + link esqueceu */}
          <View style={styles.labelRow}>
            <Text style={styles.label}>SENHA</Text>
            <TouchableOpacity onPress={() => router.push('/(auth)/forgot-password')}>
              <Text style={[styles.forgotLink, {color: theme.primary}]}>Esqueceu a senha?</Text>
            </TouchableOpacity>
          </View>
          <FieldInput
            Icon={Lock}
            inputRef={passwordRef as RefObject<TextInput>}
            onChangeText={onChange('password')}
            placeholder="••••••••"
            value={password as string}
            error={errors.password}
            secureTextEntry
            returnKeyType="done"
            onSubmitEditing={onLogin}
          />
  
          {/* Botão Entrar */}
          <TouchableOpacity
            style={[styles.submitButton, {backgroundColor: theme.primary}]}
            onPress={onLogin}
            disabled={loading}
            activeOpacity={0.85}
          >
            {loading
              ? <ActivityIndicator color={theme.primary} />
              : <Text style={styles.submitButtonText}>Entrar</Text>
            }
          </TouchableOpacity>
  
          {/* Divisor */}
          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>OU ENTRE COM</Text>
            <View style={styles.dividerLine} />
          </View>
  
          {/* Botões sociais */}
          <View style={styles.socialRow}>
            <TouchableOpacity
              style={styles.googleButton}
              onPress={onGoogleLogin}
              disabled={loadingGoogle}
              activeOpacity={0.8}
      >
        {loadingGoogle
          ? <ActivityIndicator color="#374151" />
          : <>
              {/* <GoogleLogo width={18} height={18} /> */}
              <Text style={styles.googleText}>Google</Text>
            </>
        }
      </TouchableOpacity>
          </View>
        </View>
  
        {/* ── Link de cadastro ── */}
        <View style={styles.registerRow}>
          <Text style={styles.registerText}>Não tem uma conta? </Text>
          <TouchableOpacity onPress={() => router.push({
            pathname: '/(auth)/register',
            params: pendingInvite ? { pendingInvite } : {}
          })}>
            <Text style={[styles.registerLink, {color: theme.primary}]}>Cadastre-se</Text>
          </TouchableOpacity>
        </View>
  
      </ScrollView>
    );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 1,
    backgroundColor: '#EEF2F7',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
    alignItems: 'center',
    gap: 24,
  },

  // Hero
  hero: {
    alignItems: 'center',
    gap: 6,
  },
  logoBox: {
    width: 150,
    height: 150,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoEmoji: {
    fontSize: 32,
  },
  appName: {
    fontSize: 28,
    fontWeight: '800',
    color: '#005da7',
    letterSpacing: -0.5,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    marginTop: 4,
  },
  heroSubtitle: {
    fontSize: 14,
    color: '#6B7280',
  },

  // Card
  card: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 24,
    gap: 12,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },

  // Labels
  label: {
    fontSize: 11,
    fontWeight: '700',
    color: '#94A3B8',
    letterSpacing: 1,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  forgotLink: {
    fontSize: 13,
    fontWeight: '700',
  },

  // Inputs
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#F1F5F9',
    borderRadius: 14,
    paddingHorizontal: 16,
    height: 54,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#111827',
  },

  // Botão principal
  submitButton: {
    backgroundColor: '#005da7',
    height: 58,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#005da7',
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 6,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.3,
  },

  // Divisor
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginVertical: 4,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  dividerText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#9CA3AF',
    letterSpacing: 0.8,
  },

  // Sociais
  socialRow: {
    flexDirection: 'row',
    gap: 12,
  },
  googleButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 52,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    backgroundColor: '#fff',
  },
  googleLogo: {
    fontSize: 16,
    fontWeight: '700',
    color: '#4285F4',
  },
  googleText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#374151',
  },
  appleButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 52,
    borderRadius: 14,
    backgroundColor: '#111827',
  },
  appleIcon: {
    fontSize: 13,
    fontWeight: '700',
    color: '#fff',
    fontFamily: 'monospace',
  },
  appleText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#fff',
  },

  // Link de cadastro
  registerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  registerText: {
    fontSize: 14,
    color: '#6B7280',
  },
  registerLink: {
    fontSize: 14,
    fontWeight: '700',
  },
  // styles para o bloco DEV
devSection: { margin: 16, padding: 16, backgroundColor: '#FEF3C7', borderRadius: 12, gap: 8 },
devLabel:   { fontSize: 11, fontWeight: '700', color: '#92400E' },
devRow:     { flexDirection: 'row', gap: 8 },
devInput:   { flex: 1, backgroundColor: '#fff', borderRadius: 10, paddingHorizontal: 12, height: 40, fontSize: 13 },
devButton:  { backgroundColor: '#F59E0B', paddingHorizontal: 16, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
});