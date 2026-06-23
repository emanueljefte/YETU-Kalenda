import { useTheme } from '@/src/providers/ThemeContext';
import { MembersProps } from '@/src/types/member.type';
import { Link } from 'expo-router';
import { ChevronRight, MessageSquare, PlusCircle, Users as UsersIcon } from 'lucide-react-native';
import { ActivityIndicator, Image, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import FamilySelector from '../member/family-selector';


export const MembersPage = ({loading, onOpenGroupChat, onOpenChat, members, id, label} : MembersProps) => {
  const {theme} = useTheme()
  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator color={theme.primary} />
      </View>
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={[styles.header, {backgroundColor: theme.primary}]}>
        <View style={styles.headerTitleContainer}>
          <UsersIcon size={24} color="#ffffff" />
          <Text style={styles.headerLogo}>Membros</Text>
        </View>

        {/* Botão chat em grupo */}
        <TouchableOpacity style={styles.headerIcon} onPress={onOpenGroupChat}>
          <MessageSquare size={24} color="#ffffff" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      <FamilySelector />
        <View style={styles.membersList}>
          {members.map((member) => (
            <TouchableOpacity
              key={member.id}
              style={[
                styles.memberCard, {shadowColor: theme.primary},
                member.user_id === id && styles.memberCardSelf 
              ]}
            >
              <View style={styles.memberCardLeft}>
                <View style={styles.avatarContainer}>
                  {member.avatar_url
                    ? <Image source={{ uri: member.avatar_url }} style={styles.memberAvatar} />
                    : (
                      <View style={[styles.memberAvatar, styles.avatarFallback]}>
                        <Text style={styles.avatarFallbackText}>
                          {member.name.charAt(0).toUpperCase()}
                        </Text>
                      </View>
                    )
                  }
                  <View style={[styles.statusDot, { backgroundColor: member.is_online ? '#10B981' : '#D1D5DB' }]} />
                </View>

                <View style={styles.memberInfo}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                    <Text style={styles.memberName}>{member.name}</Text>
                    {member.user_id === id && (
                      <View style={styles.youBadge}>
                        <Text style={styles.youBadgeText}>Tu</Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.memberRole}>{label(member)}</Text>
                </View>
              </View>

              {/* Só mostra botão de chat para os outros membros */}
              {member.user_id !== id && (
                <View style={styles.memberCardRight}>
                  <TouchableOpacity
                    onPress={() => onOpenChat(member.user_id, member.name)}
                    style={styles.chatButton}
                  >
                    <MessageSquare size={20} color={theme.primary} />
                  </TouchableOpacity>
                  <ChevronRight size={20} color="#c1c7d3" />
                </View>
              )}
            </TouchableOpacity>
          ))}

          <Link href="/modals/add-member" asChild>
            <TouchableOpacity style={StyleSheet.flatten([
                styles.addButton, 
                { backgroundColor: theme.primary }
              ])}>
              <PlusCircle size={24} color="#ffffff" />
              <Text style={styles.addButtonText}>Adicionar Membro</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f9fb',
  },
  scrollContent: {
    paddingBottom: 100,
  },
  header: {
    padding: 16,
    paddingTop: Platform.OS === 'android' ? 30 : 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerLogo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginLeft: 8,
  },
  headerIcon: {
    padding: 8,
  },
  membersList: {
    padding: 16,
    gap: 12,
  },
  memberCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#4a90e2',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 4,
  },
  memberCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 16,
  },
  memberAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: '#eceef0',
  },
  statusDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  memberInfo: {
    justifyContent: 'center',
  },
  memberName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#191c1e',
  },
  memberRole: {
    fontSize: 14,
    color: '#414751',
    marginTop: 2,
  },
  memberCardRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  addButton: {
    marginTop: 24,
    paddingVertical: 16,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  addButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  memberCardSelf: {
    borderWidth: 1.5,
    borderColor: '#F97316',
  },
  avatarFallback: {
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarFallbackText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#005da7',
  },
  youBadge: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  youBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#005da7',
  },
  chatButton: {
    padding: 6,
    backgroundColor: '#EFF6FF',
    borderRadius: 8,
  },
})
