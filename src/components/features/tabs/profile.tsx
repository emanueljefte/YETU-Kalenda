import { useTheme } from '@/src/providers/ThemeContext';
import { Database } from '@/src/types/database.types';
import { Calendar, ChevronRight, Users } from 'lucide-react-native';
import { Image, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { MenuItemsProps } from '../../../types/profile.types';
import FamilySelector from '../member/family-selector';

type ProfileProps = {
  profile: Database['public']['Tables']['profiles']['Row'];
  menuItems: MenuItemsProps[];
  monthEvents: number;
  membersFamily: number;
  onPress: (item: MenuItemsProps) => void;
}

export const ProfilePage = ({profile, menuItems, monthEvents, membersFamily, onPress} : ProfileProps) => {
  const {theme} = useTheme()
  return (
    <SafeAreaView style={styles.container}>
      {/* Top Bar */}
      <View style={[styles.header, {backgroundColor: theme.primary}]}>
        <View style={styles.headerTitleContainer}>
          <Calendar size={28} color="#ffffff" />
          <Text style={styles.headerLogo}>Agenda Familiar</Text>
        </View>
        <TouchableOpacity style={styles.headerIcon}>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      <FamilySelector />
        <View style={styles.content}>
          {/* Profile Hero */}
          <View style={styles.profileHero}>
            <View style={styles.avatarWrapper}>
              <View style={[styles.avatarBorder, {borderColor: theme.primaryAlpha}]}>
                <Image 
                  // source={profile?.avatar_url ? { uri: profile.avatar_url } : require('')} 
                  source={{ uri: profile?.avatar_url! }} 
                  style={styles.profileImage} 
                />
              </View>
            </View>
            <Text style={[styles.profileName, {color: theme.primary}]}>{profile?.name}</Text>
            <View style={styles.roleBadge}>
              <Text style={styles.roleBadgeText}>{profile?.member_role === 'outro' ? profile.custom_role : profile?.member_role} da Família</Text>
            </View>
          </View>

          {/* Menu Items */}
          <View style={styles.menuList}>
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <TouchableOpacity
                  key={item.title}
                  style={styles.menuItem}
                  onPress={() => onPress(item)}
                >
                  <View style={styles.menuItemLeft}>
                    <View style={[styles.menuItemIconContainer, { backgroundColor: item.color }]}>
                      <Icon size={24} color={item.iconColor} />
                    </View>
                    <View>
                      <Text style={styles.menuItemTitle}>{item.title}</Text>
                      <Text style={styles.menuItemSubtitle}>{item.subtitle}</Text>
                    </View>
                  </View>
                  <ChevronRight size={20} color="#c1c7d3" />
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Stats Row */}
          <View style={styles.statsRow}>
            <View style={[styles.statsCard, { backgroundColor: theme.primary }]}>
              <Text style={styles.statsCardLabel}>EVENTOS</Text>
              <Text style={styles.statsCardValue}>{monthEvents}</Text>
              <Text style={styles.statsCardSubtitle}>Este mês</Text>
            </View>
            <View style={[styles.statsCard, { backgroundColor: '#e6e8ea' }]}>
              <Users size={64} style={styles.statsCardIcon} color="#005da7" />
              <Text style={[styles.statsCardLabel, { color: '#414751' }]}>MEMBROS</Text>
              <Text style={[styles.statsCardValue, { color: '#191c1e' }]}>{membersFamily}</Text>
            </View>
          </View>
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
    backgroundColor: '#005da7',
    padding: 16,
    paddingTop: Platform.OS === 'android' ? 40 : 16,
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
  content: {
    padding: 16,
  },
  profileHero: {
    alignItems: 'center',
    marginVertical: 24,
  },
  avatarWrapper: {
    position: 'relative',
  },
  avatarBorder: {
    width: 128,
    height: 128,
    borderRadius: 64,
    borderWidth: 4,
    borderColor: '#005da7',
    padding: 2,
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8,
  },
  profileImage: {
    width: '100%',
    height: '100%',
    borderRadius: 60,
  },
  cameraButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#2976c7',
    padding: 6,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  profileName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#005da7',
    marginTop: 16,
  },
  roleBadge: {
    backgroundColor: '#e6e8ea',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 8,
  },
  roleBadgeText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#717783',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  menuList: {
    marginTop: 32,
    gap: 16,
  },
  menuItem: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#4a90e2',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 4,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  menuItemIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuItemTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#191c1e',
  },
  menuItemSubtitle: {
    fontSize: 14,
    color: '#414751',
  },
  logoutButton: {
    backgroundColor: '#fff1f2',
    padding: 20,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#fee2e2',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 32,
  },
  statsCard: {
    flex: 1,
    padding: 20,
    borderRadius: 24,
    minHeight: 140,
    justifyContent: 'flex-end',
    position: 'relative',
    overflow: 'hidden',
  },
  statsCardLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#ffffff',
    opacity: 0.8,
    letterSpacing: 1.2,
  },
  statsCardValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginTop: 4,
  },
  statsCardSubtitle: {
    fontSize: 14,
    color: '#ffffff',
    marginTop: 4,
  },
  statsCardIcon: {
    position: 'absolute',
    top: -16,
    right: -16,
    opacity: 0.1,
  },
});
