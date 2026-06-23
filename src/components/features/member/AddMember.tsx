import { useTheme } from '@/src/providers/ThemeContext';
import { AddMemberProps } from '@/src/types/member.type';
import { router } from 'expo-router';
import { Check, ChevronLeft, Link as LinkIcon, Mail, ShieldCheck, User } from 'lucide-react-native';
import { ActivityIndicator, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function AddMemberPage({copyToClipboard, email, loading, onCancel, onSendInvite, pendingList, role, setEmail, setRole} : AddMemberProps) {
  const {theme} = useTheme()
  return (
    <SafeAreaView style={styles.container}>
          {/* Header */}
          <View style={[styles.header, {backgroundColor: theme.primary}]}>
            <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.canGoBack() ? router.back() : router.replace('/(tabs)')}
          >
            <ChevronLeft size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Convidar Membro</Text>
        </View>
          </View>
    
          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
            <View style={styles.content}>
              <View style={styles.heroSection}>
                <Text style={styles.heroTitle}>Adicionar Membro</Text>
                <Text style={styles.heroSubtitle}>Traga sua família para organizar a rotina juntos.</Text>
              </View>
    
              <View style={styles.card}>
                {/* Email Invitations */}
                <View style={styles.inputSection}>
                  <Text style={[styles.inputLabel, {color: theme.primaryAlpha}]}>CONVIDAR POR E-MAIL</Text>
                  <View style={styles.inputRow}>
                    <TextInput 
                      style={styles.input}
                      placeholder="nome@exemplo.com"
                      placeholderTextColor="#717783"
                      keyboardType="email-address"
                      autoCapitalize="none"
                      value={email}
                      onChangeText={setEmail}
                    />
                    <TouchableOpacity
      style={[styles.sendButton, {backgroundColor: theme.primary}, loading && { opacity: 0.7 }]}
      onPress={onSendInvite}
      disabled={loading}
    >
      {loading
        ? <ActivityIndicator color="#fff" size="small" />
        : <Text style={styles.sendButtonText}>Enviar</Text>
      }
    </TouchableOpacity>
                  </View>
                </View>
    
                {/* Link Invitation */}
                <View style={styles.linkCard}>
                  <View style={styles.linkCardLeft}>
                    <View style={styles.linkIconContainer}>
                      <LinkIcon size={24} color="#ffffff" />
                    </View>
                    <View>
                      <Text style={styles.linkTitle}>Link de Acesso</Text>
                      <Text style={styles.linkSubtitle}>Qualquer um com o link pode entrar.</Text>
                    </View>
                  </View>
                  <TouchableOpacity onPress={copyToClipboard}>
                    <Text style={[styles.copyText, {color: theme.primary}]}>Copiar</Text>
                  </TouchableOpacity>
                </View>
    
                <View style={styles.divider} />
    
                {/* Role Config */}
                <View style={styles.roleSection}>
  <Text style={styles.inputLabel}>CONFIGURAR PERFIL</Text>
  <View style={styles.roleGrid}>
    
    {/* Card Administrador */}
    <TouchableOpacity 
      style={[
        styles.roleCard, 
        role === 'admin' && {borderColor: theme.primary, backgroundColor: theme.primaryAlpha}
      ]}
      onPress={() => setRole('admin')} // Atualiza o estado
      activeOpacity={0.7}
    >
      <ShieldCheck 
        size={24} 
        color={role === 'admin' ? "#005da7" : "#414751"} 
        style={styles.roleIcon} 
      />
      <Text style={styles.roleTitleText}>Administrador</Text>
      <Text style={styles.roleDescription}>Pode editar tudo e convidar pessoas.</Text>
      
      {role === 'admin' && (
        <View style={styles.activeCheck}>
          <Check size={10} color="#ffffff" strokeWidth={4} />
        </View>
      )}
    </TouchableOpacity>

    {/* Card Membro */}
    <TouchableOpacity 
      style={[
        styles.roleCard, 
        role === 'member' && {borderColor: theme.primary, backgroundColor: theme.primaryAlpha}
      ]}
      onPress={() => setRole('member')} // Atualiza o estado
      activeOpacity={0.7}
    >
      <User 
        size={24} 
        color={role === 'member' ? "#005da7" : "#414751"} 
        style={styles.roleIcon} 
      />
      <Text style={styles.roleTitleText}>Membro</Text>
      <Text style={styles.roleDescription}>Apenas visualiza e adiciona eventos.</Text>
      
      {role === 'member' && (
        <View style={styles.activeCheck}>
          <Check size={10} color="#ffffff" strokeWidth={4} />
        </View>
      )}
    </TouchableOpacity>

  </View>
</View>
              </View>
    
              {/* Pending Invitations */}
              <View style={styles.pendingSection}>
                <Text style={styles.pendingTitle}>Convites Pendentes</Text>
                <View style={styles.pendingList}>
  {pendingList.map((item) => (
      <View key={item.id} style={[styles.pendingItem, { borderLeftColor: item.role === 'admin' ? '#005da7' : '#fc9d41' }]}>
        <View style={styles.pendingItemLeft}>
          <View style={styles.mailIconContainer}>
            <Mail size={20} color="#717783" />
          </View>
          <View>
            <Text style={styles.pendingEmail}>{item.invited_email}</Text>
            <Text style={styles.pendingMeta}>
              {item.role === 'admin' ? 'Administrador' : 'Membro'} • Aguardando
            </Text>
          </View>
        </View>
        <TouchableOpacity onPress={() => onCancel(item.id)}>
          <Text style={styles.cancelText}>CANCELAR</Text>
        </TouchableOpacity>
      </View>
    ))}
</View>
              </View>
            </View>
          </ScrollView>
        </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f9fb',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    backgroundColor: '#005da7',
    padding: 16,
    paddingTop: Platform.OS === 'android' ? 30 : 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLeft:   { flexDirection: 'row', alignItems: 'center', gap: 12 },
  backButton:   { padding: 4 },
  headerTitle:  { fontSize: 18, fontWeight: '700', color: '#fff' },
  
  content: {
    padding: 16,
  },
  heroSection: {
    marginVertical: 20,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#191c1e',
  },
  heroSubtitle: {
    fontSize: 18,
    color: '#414751',
    marginTop: 4,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 24,
    shadowColor: '#4a90e2',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 30,
    elevation: 4,
    gap: 32,
  },
  inputSection: {
    gap: 16,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#005da7',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 12,
  },
  input: {
    flex: 1,
    backgroundColor: '#f2f4f6',
    borderRadius: 12,
    padding: 16,
    fontSize: 14,
    color: '#191c1e',
  },
  sendButton: {
    backgroundColor: '#005da7',
    paddingHorizontal: 24,
    justifyContent: 'center',
    borderRadius: 12,
  },
  sendButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  linkCard: {
    backgroundColor: 'rgba(252, 157, 65, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(252, 157, 65, 0.2)',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  linkCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    flex: 1,
  },
  linkIconContainer: {
    backgroundColor: '#fc9d41',
    padding: 12,
    borderRadius: 24,
  },
  linkTitle: {
    fontWeight: 'bold',
    color: '#6b3900',
    fontSize: 16,
  },
  linkSubtitle: {
    fontSize: 12,
    color: '#414751',
  },
  copyText: {
    color: '#005da7',
    fontWeight: 'bold',
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(193, 199, 211, 0.3)',
  },
  roleSection: {
    gap: 20,
  },
  roleGrid: {
    flexDirection: 'row',
    gap: 16,
  },
  roleCard: {
    flex: 1,
    padding: 16,
    borderWidth: 2,
    borderColor: '#c1c7d3',
    borderRadius: 12,
    position: 'relative',
  },
  roleCardActive: {
    borderColor: '#005da7',
    backgroundColor: 'rgba(0, 93, 167, 0.05)',
  },
  roleIcon: {
    marginBottom: 8,
  },
  roleTitleText: {
    fontWeight: 'bold',
    color: '#191c1e',
    fontSize: 16,
  },
  roleDescription: {
    fontSize: 10,
    color: '#414751',
    marginTop: 4,
  },
  activeCheck: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 20,
    height: 20,
    backgroundColor: '#005da7',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pendingSection: {
    marginTop: 40,
    gap: 20,
  },
  pendingTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#191c1e',
  },
  pendingList: {
    gap: 12,
  },
  pendingItem: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: true ? 16 : 0, // Placeholder
    borderLeftWidth: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  pendingItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  pendingAvatarWrapper: {
    position: 'relative',
  },
  pendingAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  pendingBadge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    backgroundColor: '#ffffff',
    padding: 2,
    borderRadius: 10,
  },
  mailIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pendingEmail: {
    fontWeight: 'bold',
    color: '#191c1e',
    fontSize: 14,
  },
  pendingMeta: {
    fontSize: 12,
    color: '#717783',
  },
  cancelText: {
    color: '#ba1a1a',
    fontSize: 10,
    fontWeight: 'bold',
  },
});
