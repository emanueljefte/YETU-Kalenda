import { PRESET_AVATARS } from '@/src/constants/avatar';
import { FAMILY_ROLES } from '@/src/constants/family_rules';
import { useTheme } from '@/src/providers/ThemeContext';
import { RegisterProps } from '@/src/types/auth.types';
import { router } from 'expo-router';
import { Camera, CheckCircle, Lock, Mail, User } from 'lucide-react-native';
import { RefObject } from 'react';
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import FieldInput from '../../ui/FieldInput';
import Header from '../../ui/Header';


export default function RegisterPage({scrollRef, customAvatar, emailRef, errors, fields, loading, onChange, onPickImage, onRegister, onSelectPresetAvatar, passwordConfirmRef, passwordRef, role, selectedAvatar, customRole, setCustomRole, setRole} : RegisterProps) {
  const {theme} = useTheme()
  return (
    <KeyboardAvoidingView
      behavior="height"
      keyboardVerticalOffset={0}
      style={styles.root}
    >
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Header
          title="Criar Perfil"
          subtitle="Junte-se ao círculo da sua família para organizar o dia a dia"
        />

        {/* ── Avatar picker ── */}
        <View style={styles.card}>
          <Text style={styles.sectionLabel}>ESCOLHA SEU AVATAR</Text>

          <View style={styles.avatarGrid}>
            {PRESET_AVATARS.map((src, i) => {
              const isActive = selectedAvatar === i && !customAvatar;
              return (
                <TouchableOpacity
                  key={i}
                  onPress={() => onSelectPresetAvatar(i)}
                  style={[styles.avatarWrapper, isActive && {borderColor: theme.primaryAlpha}]}
                  activeOpacity={0.8}
                >
                  <Image source={src} style={styles.avatarImage} />
                  {isActive && (
                    <View style={[styles.avatarCheck, {backgroundColor: theme.primary}]}>
                      <CheckCircle width={16} height={16} color="#fff" />
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}

            {/* Botão de upload */}
            <TouchableOpacity
              onPress={onPickImage}
              style={[
                styles.avatarWrapper,
                styles.uploadButton, {backgroundColor: theme.primaryAlpha, borderColor: theme.primary},
                customAvatar ? {borderColor: theme.primary} : null,
              ]}
              activeOpacity={0.8}
            >
              {customAvatar ? (
                <>
                  <Image source={{ uri: customAvatar }} style={styles.avatarImage} />
                  <View style={styles.avatarCheck}>
                    <CheckCircle width={16} height={16} color="#fff" />
                  </View>
                </>
              ) : (
                <Camera width={28} height={28} color={theme.primary} strokeWidth={1.5} />
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* ── Campos de texto ── */}
        <View style={styles.card}>
          <Text style={styles.sectionLabel}>NOME COMPLETO</Text>
          <FieldInput
            Icon={User}
            onChangeText={onChange('name')}
            placeholder="Como quer ser chamado?"
            value={fields.name as string}
            error={errors.name}
            autoCapitalize="words"
            returnKeyType="next"
            onSubmitEditing={() => emailRef.current?.focus()}
          />

          <Text style={[styles.sectionLabel, { marginTop: 16 }]}>E-MAIL</Text>
          <FieldInput
            Icon={Mail}
            inputRef={emailRef as RefObject<TextInput>}
            onChangeText={onChange('email')}
            placeholder="seu@email.com"
            value={fields.email as string}
            error={errors.email}
            KeyboardType="email-address"
            autoCapitalize="none"
            returnKeyType="next"
            onSubmitEditing={() => passwordRef.current?.focus()}
          />

          <Text style={[styles.sectionLabel, { marginTop: 16 }]}>SENHA</Text>
          <FieldInput
            Icon={Lock}
            inputRef={passwordRef as RefObject<TextInput>}
            onChangeText={onChange('password')}
            placeholder="Mínimo 8 caracteres"
            value={fields.password as string}
            error={errors.password}
            secureTextEntry
            returnKeyType="next"
            onSubmitEditing={() => passwordConfirmRef.current?.focus()}
          />

          <Text style={[styles.sectionLabel, { marginTop: 16 }]}>CONFIRMAR SENHA</Text>
          <FieldInput
            Icon={Lock}
            inputRef={passwordConfirmRef as RefObject<TextInput>}
            onChangeText={onChange('passwordConfirm')}
            placeholder="Repita sua senha"
            value={fields.passwordConfirm as string}
            error={errors.passwordConfirm}
            secureTextEntry
            returnKeyType="done"
            onSubmitEditing={onRegister}
          />
        </View>

        {/* ── Papel na família ── */}
        <View style={styles.card}>
          <Text style={styles.sectionLabel}>PAPEL NA FAMÍLIA</Text>

          <View style={styles.roleGrid}>
            {FAMILY_ROLES.map(({ key, label, Icon }) => {
              const isActive = role === key;
              return (
                <TouchableOpacity
                  key={key}
                  onPress={() => setRole(key)}
                  style={[styles.roleChip, isActive && {backgroundColor: theme.primaryAlpha, borderColor: theme.primary}]}
                  activeOpacity={0.8}
                >
                  <Icon
                    width={16}
                    height={16}
                    color={isActive ? theme.primary : '#374151'}
                    strokeWidth={1.8}
                  />
                  <Text style={[styles.roleChipText, isActive && {color: theme.primary}]}>
                    {label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Campo extra quando "Outro" estiver selecionado */}
          {role === 'outro' && (
            <View style={styles.customRoleWrapper}>
              <TextInput
                style={styles.customRoleInput}
                placeholder="Qual é o seu papel?"
                placeholderTextColor="#9CA3AF"
                value={customRole}
                onChangeText={setCustomRole}
                autoFocus
              />
            </View>
          )}
        </View>

        {/* ── Botão principal ── */}
        <TouchableOpacity
          onPress={onRegister}
          style={[styles.submitButton, {backgroundColor: theme.primary, shadowColor: theme.primaryAlpha}]}
          disabled={loading}
          activeOpacity={0.85}
        >
          {loading
            ? <ActivityIndicator color={theme.primary} />
            : <Text style={styles.submitButtonText}>Criar meu Perfil →</Text>
          }
        </TouchableOpacity>

        {/* ── Link de login ── */}
        <View style={styles.loginRow}>
          <Text style={styles.loginText}>Já tem uma conta? </Text>
          <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
            <Text style={[styles.loginLink, {color: theme.primary}]}>Entrar</Text>
          </TouchableOpacity>
        </View>

        {/* ── Termos ── */}
        <Text style={styles.terms}>
          AO CRIAR UMA CONTA, VOCÊ CONCORDA COM NOSSOS{' '}
          <Text style={styles.termsLink}>TERMOS DE USO</Text>
          {' '}E{' '}
          <Text style={styles.termsLink}>POLÍTICA DE PRIVACIDADE</Text>.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flexGrow: 1,
    backgroundColor: '#F0F4F8',
  },
  scroll: {
    padding: 20,
    paddingBottom: 48,
    gap: 16,
  },

  // Cards
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#94A3B8',
    letterSpacing: 1,
    marginBottom: 12,
  },

  // Avatares
  avatarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'center',
  },
  avatarWrapper: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 2,
    borderColor: 'transparent',
    overflow: 'hidden',
    position: 'relative',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  avatarCheck: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    borderRadius: 10,
    padding: 2,
  },
  uploadButton: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderStyle: 'dashed',
  },

  // Roles
  roleGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  roleChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 50,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    backgroundColor: '#fff',
  },
  roleChipText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  roleChipTextActive: {
    color: '#fff',
  },
  customRoleWrapper: {
    marginTop: 14,
    borderWidth: 1.5,
    borderColor: '#005da7',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: '#EFF6FF',
  },
  customRoleInput: {
    fontSize: 15,
    color: '#111827',
  },

  // Submit
  submitButton: {
    height: 60,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOpacity: 0.35,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.3,
  },

  // Login row
  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginText: {
    fontSize: 14,
    color: '#6B7280',
  },
  loginLink: {
    fontSize: 14,
    fontWeight: '700',
  },

  // Termos
  terms: {
    fontSize: 10,
    color: '#9CA3AF',
    textAlign: 'center',
    letterSpacing: 0.3,
    lineHeight: 16,
  },
  termsLink: {
    textDecorationLine: 'underline',
    color: '#6B7280',
  },

  // Success
  successContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    gap: 8,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
  },
  successSubtitle: {
    fontSize: 16,
    color: '#6B7280',
  },
});