import { useTheme } from '@/src/providers/ThemeContext'
import { FamilyProps } from '@/src/types/family.types'
import { router } from 'expo-router'
import {
  ChevronLeft,
  ChevronRight,
  Crown,
  LogOut,
  Settings,
  Shield,
  Trash2,
  UserPlus,
  Users
} from 'lucide-react-native'
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text, TouchableOpacity,
  View
} from 'react-native'
import FamilySelector from '../member/family-selector'

export default function FamilyPage({family, formatJoinedAt, getMemberRoleLabel, onDeleteFamily, onLeaveFamily, onPromote, onRemoveMember, id, isAdmin, members} : FamilyProps) {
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
          <Text style={styles.headerTitle}>Minha Família</Text>
        </View>

        {isAdmin && (
          <TouchableOpacity
            style={styles.headerAction}
            onPress={() => router.push('/modals/add-member')}
          >
            <UserPlus size={20} color="#fff" />
          </TouchableOpacity>
        )}
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

      <FamilySelector />

        {/* Card da família */}
        <View style={styles.familyCard}>
          <View style={[styles.familyIcon, { backgroundColor: family?.color }]}>
  {family?.emoji ? (
    <View style={{ width: 60, height: 60, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: 40, includeFontPadding: false, textAlignVertical: 'center' }}>
        {family?.emoji}
      </Text>
    </View>
  ) : (
    <Users size={28} color="#a76100" />
  )}
</View>
          <View style={styles.familyInfo}>
            <Text style={styles.familyName}>{family?.name}</Text>
            <Text style={styles.familyMeta}>{members.length} membro(s)</Text>
          </View>
          {isAdmin && (
            <TouchableOpacity
              style={styles.editFamilyButton}
              onPress={() => router.push('/modals/edit-family')}
            >
              <Settings size={18} color={theme.primaryAlpha} />
            </TouchableOpacity>
          )}
        </View>

        {/* Lista de membros */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>MEMBROS ({members.length})</Text>

          {members.map(member => {
            const isMe    = member.user_id === id
            const isOwner = family?.created_by === member.user_id

            return (
              <View key={member.id} style={[styles.memberCard, isMe && styles.memberCardMe]}>
                {/* Avatar */}
                <View style={styles.memberAvatarWrapper}>
                  {member.profiles.avatar_url
                    ? <Image source={{ uri: member.profiles.avatar_url }} style={styles.memberAvatar} />
                    : (
                      <View style={[styles.memberAvatar, styles.avatarFallback]}>
                        <Text style={styles.avatarFallbackText}>
                          {member.profiles.name.charAt(0).toUpperCase()}
                        </Text>
                      </View>
                    )
                  }
                  {/* Badge de role */}
                  {member.role === 'admin' && (
                    <View style={styles.adminBadge}>
                      <Shield size={10} color="#fff" />
                    </View>
                  )}
                </View>

                {/* Info */}
                <View style={styles.memberInfo}>
                  <View style={styles.memberNameRow}>
                    <Text style={styles.memberName}>{member.profiles.name}</Text>
                    {isMe && (
                      <View style={styles.meBadge}>
                        <Text style={styles.meBadgeText}>Tu</Text>
                      </View>
                    )}
                    {isOwner && (
                      <Crown size={14} color="#F59E0B" />
                    )}
                  </View>
                  <Text style={styles.memberRole}>{getMemberRoleLabel(member)}</Text>
                  <Text style={styles.memberJoined}>
                    Entrou em {formatJoinedAt(member.joined_at)}
                  </Text>
                </View>

                {/* Ações (só admin pode gerir outros) */}
                {isAdmin && !isMe && (
                  <View style={styles.memberActions}>
                    <TouchableOpacity
                      style={styles.memberActionButton}
                      onPress={() => onPromote(member)}
                    >
                      <Shield
                        size={16}
                        color={member.role === 'admin' ? '#005da7' : '#94A3B8'}
                      />
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.memberActionButton}
                      onPress={() => onRemoveMember(member)}
                    >
                      <Trash2 size={16} color="#EF4444" opacity={0.7} />
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            )
          })}
        </View>

        {/* Ações da família */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>AÇÕES</Text>

          {/* Convidar membro */}
          {isAdmin && (
            <TouchableOpacity
              style={styles.actionRow}
              onPress={() => router.push('/modals/add-member')}
              activeOpacity={0.8}
            >
              <View style={[styles.actionIcon, { backgroundColor: '#EFF6FF' }]}>
                <UserPlus size={18} color="#005da7" />
              </View>
              <Text style={styles.actionText}>Convidar membro</Text>
              <ChevronRight size={16} color="#CBD5E1" />
            </TouchableOpacity>
          )}

          {/* Sair da família */}
          <TouchableOpacity
            style={styles.actionRow}
            onPress={onLeaveFamily}
            activeOpacity={0.8}
          >
            <View style={[styles.actionIcon, { backgroundColor: '#FEF3C7' }]}>
              <LogOut size={18} color="#F59E0B" />
            </View>
            <Text style={[styles.actionText, { color: '#F59E0B' }]}>Sair da família</Text>
            <ChevronRight size={16} color="#CBD5E1" />
          </TouchableOpacity>

          {/* Apagar família — só admin e criador */}
          {isAdmin && family?.created_by === id && (
            <TouchableOpacity
              style={styles.actionRow}
              onPress={onDeleteFamily}
              activeOpacity={0.8}
            >
              <View style={[styles.actionIcon, { backgroundColor: '#FEE2E2' }]}>
                <Trash2 size={18} color="#EF4444" />
              </View>
              <Text style={[styles.actionText, { color: '#EF4444' }]}>Apagar família</Text>
              <ChevronRight size={16} color="#CBD5E1" />
            </TouchableOpacity>
          )}
        </View>

      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container:    { flex: 1, backgroundColor: '#F0F4F8' },

  // Header
  header:       { backgroundColor: '#005da7', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, paddingTop: 30 },
  headerLeft:   { flexDirection: 'row', alignItems: 'center', gap: 12 },
  backButton:   { padding: 4 },
  headerTitle:  { fontSize: 18, fontWeight: '700', color: '#fff' },
  headerAction: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },

  scroll: { padding: 16, gap: 16, paddingBottom: 48 },

  // Family card
  familyCard:       { backgroundColor: '#fff', borderRadius: 20, padding: 18, flexDirection: 'row', alignItems: 'center', gap: 14, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  familyIcon:       { width: 56, height: 56, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  familyInfo:       { flex: 1 },
  familyName:       { fontSize: 18, fontWeight: '800', color: '#111827' },
  familyMeta:       { fontSize: 13, color: '#6B7280', marginTop: 2 },
  editFamilyButton: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#EFF6FF', alignItems: 'center', justifyContent: 'center' },

  // Section
  section:      { gap: 10 },
  sectionTitle: { fontSize: 11, fontWeight: '700', color: '#94A3B8', letterSpacing: 1, paddingHorizontal: 4 },

  // Member card
  memberCard:        { backgroundColor: '#fff', borderRadius: 16, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  memberCardMe:      { borderWidth: 1.5, borderColor: '#005da7' },
  memberAvatarWrapper: { position: 'relative' },
  memberAvatar:      { width: 48, height: 48, borderRadius: 24 },
  avatarFallback:    { backgroundColor: '#DBEAFE', alignItems: 'center', justifyContent: 'center' },
  avatarFallbackText:{ fontSize: 18, fontWeight: '700', color: '#005da7' },
  adminBadge:        { position: 'absolute', bottom: 0, right: 0, width: 18, height: 18, borderRadius: 9, backgroundColor: '#005da7', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#fff' },
  memberInfo:        { flex: 1, gap: 2 },
  memberNameRow:     { flexDirection: 'row', alignItems: 'center', gap: 6 },
  memberName:        { fontSize: 15, fontWeight: '700', color: '#111827' },
  meBadge:           { backgroundColor: '#EFF6FF', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
  meBadgeText:       { fontSize: 10, fontWeight: '800', color: '#005da7' },
  memberRole:        { fontSize: 13, color: '#6B7280' },
  memberJoined:      { fontSize: 11, color: '#94A3B8' },
  memberActions:     { flexDirection: 'row', gap: 4 },
  memberActionButton:{ width: 32, height: 32, borderRadius: 10, backgroundColor: '#F1F5F9', alignItems: 'center', justifyContent: 'center' },

  // Actions
  actionRow:  { backgroundColor: '#fff', borderRadius: 14, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  actionIcon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  actionText: { flex: 1, fontSize: 15, fontWeight: '600', color: '#111827' },
})