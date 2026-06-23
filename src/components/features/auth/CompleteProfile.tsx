import { FAMILY_ROLES } from '@/src/constants/family_rules';
import { useTheme } from '@/src/providers/ThemeContext';
import { CompleteProfileProps } from '@/src/types/auth.types';
import { router } from 'expo-router';
import { ArrowLeft, Camera, Mail, User } from 'lucide-react-native';
import { ActivityIndicator, Image, KeyboardAvoidingView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import FieldInput from '../../ui/FieldInput';

export default function CompleteProfilePage({image, email, name, role, customRole, loading, setCustomRole, setRole, setName, onPickImage, onSave} : CompleteProfileProps) {
  const {theme} = useTheme()
  return (
    <KeyboardAvoidingView behavior="height" style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.headerRow}>
            <TouchableOpacity onPress={() => router.back()}>
                <ArrowLeft color={theme.primary} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Concluir a Configuração do Perfil</Text>
            <View style={{ width: 24 }} /> 
        </View>

        {/* Foto de Perfil Centralizada */}
        <View style={styles.avatarSection}>
          <TouchableOpacity onPress={onPickImage} style={styles.imageContainer}>
            <Image source={{ uri: image || 'https://via.placeholder.com/150' }} style={[styles.mainAvatar, {borderColor: theme.primaryAlpha}]} />
            <View style={[styles.cameraIconBadge, {borderColor: theme.primary, backgroundColor: theme.primaryAlpha}]}>
              <Camera width={16} height={16} color={theme.primary} />
            </View>
          </TouchableOpacity>
          <Text style={[styles.changePhotoText, {color: theme.primary}]}>Alterar foto de perfil</Text>
        </View>

        {/* Formulário */}
        <View style={styles.card}>
          <Text style={styles.sectionLabel}>NOME</Text>
          <FieldInput
            Icon={User}
            onChangeText={setName}
            value={name}
            autoCapitalize='words'
            placeholder="Seu nome"
          />

          <Text style={[styles.sectionLabel, { marginTop: 20 }]}>E-MAIL (Não alterável)</Text>
          <View style={styles.disabledInput}>
            <Mail width={18} height={18} color="#94A3B8" />
            <Text style={styles.disabledText}>{email}</Text>
          </View>
        </View>

        {/* Papel na Família */}
        <View style={styles.card}>
          <Text style={styles.sectionLabel}>SEU PAPEL</Text>
          <View style={styles.roleGrid}>
            {FAMILY_ROLES.map(({ key, label, Icon }) => {
              const isActive = role === key;
              return (
                <TouchableOpacity
                  key={key}
                  onPress={() => setRole(key as any)}
                  style={[styles.roleChip, isActive && {backgroundColor: theme.primary, borderColor: theme.primaryAlpha}]}
                >
                  <Icon width={14} height={14} color={isActive ? '#fff' : '#374151'} />
                  <Text style={[styles.roleChipText, isActive && styles.roleChipTextActive]}>{label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {role === 'outro' && (
            <TextInput
              style={styles.customRoleInput}
              placeholder="Qual o seu papel?"
              value={customRole}
              onChangeText={setCustomRole}
            />
          )}
        </View>

        <TouchableOpacity 
            style={[styles.submitButton, {backgroundColor: theme.primary}]} 
            onPress={onSave}
            disabled={loading}
        >
          {loading ? <ActivityIndicator color={theme.primary} /> : <Text style={styles.submitButtonText}>Salvar Alterações</Text>}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
    root: { flex: 1, backgroundColor: '#F0F4F8' },
  scroll: { padding: 20, gap: 16 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#1E293B' },
  
  avatarSection: { alignItems: 'center', marginVertical: 20 },
  imageContainer: { position: 'relative' },
  mainAvatar: { width: 120, height: 120, borderRadius: 60, borderColor: '#fff' },
  cameraIconBadge: { 
    position: 'absolute', bottom: 0, right: 5, 
    backgroundColor: '#005da7', padding: 8, borderRadius: 20,
    borderWidth: 3, borderColor: '#F0F4F8'
  },
  changePhotoText: { marginTop: 10, fontWeight: '600', fontSize: 14 },

  disabledInput: { 
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: '#F8FAFC', padding: 15, borderRadius: 12, borderWidth: 1, borderColor: '#E2E8F0' 
  },
  disabledText: { color: '#64748B', fontSize: 15 },

    card: { backgroundColor: '#fff', borderRadius: 20, padding: 20, elevation: 2 },
  sectionLabel: { fontSize: 11, fontWeight: '700', color: '#94A3B8', marginBottom: 8 },
    roleGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  roleChip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 8, paddingHorizontal: 14, borderRadius: 50, borderWidth: 1, borderColor: '#E5E7EB' },
  roleChipActive: { backgroundColor: '#005da7', borderColor: '#005da7' },
  roleChipText: { fontSize: 13, fontWeight: '600' },
  roleChipTextActive: { color: '#fff' },
  
  customRoleInput: { marginTop: 12, borderBottomWidth: 1, borderColor: '#005da7', padding: 8, fontSize: 15 },
  
  submitButton: { height: 55, borderRadius: 15, alignItems: 'center', justifyContent: 'center', marginTop: 10 },
  submitButtonText: { color: '#fff', fontSize: 16, fontWeight: '700' }
})