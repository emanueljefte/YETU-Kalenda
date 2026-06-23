import { useTheme } from '@/src/providers/ThemeContext';
import { SettingsProps } from '@/src/types/profile.types';
import { router } from 'expo-router';
import {
  ChevronLeft,
  HelpCircle,
  LogOut,
  Settings,
  Shield,
  Users
} from 'lucide-react-native';
import {
  ActivityIndicator,
  Alert,
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SettingItem } from '../../ui/SettingItem';

export default function SettingsPage({loadingSignOut, onSignOut, profile, sessionEmail} : SettingsProps) {
  const {theme} = useTheme()
  return (
    <SafeAreaView style={styles.container}>
      {/* Header Sólido Padrão */}
      <View style={[styles.header, {backgroundColor: theme.primary}]}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.canGoBack() ? router.back() : router.replace('/(tabs)')}
          >
            <ChevronLeft size={24} color="#ffffff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Configurações</Text>
        </View>
        <Settings size={22} color="#ffffff" />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        
        {/* Card de Perfil do Usuário Logado */}
        {profile && (
          <View style={styles.profileCard}>
            {profile.avatar_url ? (
              <Image source={{ uri: profile.avatar_url }} style={styles.avatar} />
            ) : (
              <View style={styles.avatarFallback}>
                <Text style={styles.avatarFallbackText}>
                  {profile.name?.charAt(0).toUpperCase() || 'U'}
                </Text>
              </View>
            )}
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>{profile.name}</Text>
              <Text style={styles.profileEmail}>{sessionEmail}</Text>
            </View>
          </View>
        )}

        {/* Grupo 1: Conta e Segurança */}
        <View style={styles.groupContainer}>
          <Text style={styles.groupLabel}>CONTA E PRIVACIDADE</Text>

          <SettingItem 
            title="Minha Família" 
            subtitle="Gerenciar membros da casa" 
            icon={Users} 
            color="#D1FAE5" 
            iconColor="#10B981"
            onPress={() => router.push('/screens/family')} 
          />

          <SettingItem 
            title="Segurança" 
            subtitle="Alterar senha e acessos" 
            icon={Shield} 
            color="#FEE2E2" 
            iconColor="#EF4444"
            onPress={() => Alert.alert('Segurança', 'Funcionalidade em desenvolvimento.')} 
          />
        </View>

        {/* Grupo 2: Preferências do App */}
        <View style={styles.groupContainer}>
          <Text style={styles.groupLabel}>PREFERÊNCIAS</Text>

          <SettingItem 
            title="Suporte" 
            subtitle="Ajuda e termos de uso" 
            icon={HelpCircle} 
            color="#EBE9FE" 
            iconColor="#8B5CF6"
            onPress={() => Alert.alert('Suporte', 'Contacto: suporte@yetuagenda.com')} 
          />
        </View>

        {/* Botão de Logout de Segurança */}
        <TouchableOpacity 
          style={[styles.logoutButton, loadingSignOut && { opacity: 0.6 }]} 
          onPress={onSignOut}
          disabled={loadingSignOut}
          activeOpacity={0.8}
        >
          {loadingSignOut ? (
            <ActivityIndicator color="#EF4444" />
          ) : (
            <>
              <LogOut size={20} color="#EF4444" />
              <Text style={styles.logoutText}>Terminar Sessão</Text>
            </>
          )}
        </TouchableOpacity>

        <Text style={styles.versionText}>Versão 1.0.0 (2026)</Text>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F4F8' },
  header: { 
    backgroundColor: '#005da7', 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    padding: 16, 
    paddingTop: Platform.OS === 'ios' ? 12 : 24 
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  backButton: { padding: 4 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#fff' },
  scroll: { padding: 20, gap: 20, paddingBottom: 48 },

  // Card do Perfil do Usuário
  profileCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  avatar: { width: 56, height: 56, borderRadius: 28 },
  avatarFallback: { 
    width: 56, 
    height: 56, 
    borderRadius: 28, 
    backgroundColor: '#DBEAFE', 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  avatarFallbackText: { fontSize: 22, fontWeight: '700', color: '#005da7' },
  profileInfo: { flex: 1, gap: 2 },
  profileName: { fontSize: 16, fontWeight: '700', color: '#0F172A' },
  profileEmail: { fontSize: 13, color: '#64748B' },

  // Grupos e Itens de Configuração
  groupContainer: { gap: 8 },
  groupLabel: { 
    fontSize: 11, 
    fontWeight: '700', 
    color: '#94A3B8', 
    letterSpacing: 1, 
    marginLeft: 4,
    marginBottom: 2
  },
  
  // Botão Sair
  logoutButton: {
    backgroundColor: '#FEE2E2',
    height: 54,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginTop: 12,
  },
  logoutText: { color: '#EF4444', fontSize: 15, fontWeight: '700' },
  versionText: { 
    textAlign: 'center', 
    fontSize: 11, 
    color: '#94A3B8', 
    fontWeight: '500',
    marginTop: 8 
  },
});