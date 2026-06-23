import { useTheme } from '@/src/providers/ThemeContext'
import { HomeProps } from '@/src/types/tabs.type'
import { formatEventDate, formatEventTime, greetings } from '@/src/util/formatations'
import { router } from 'expo-router'
import { Activity, CalendarIcon, ChevronRight, Plus } from 'lucide-react-native'
import {
  ActivityIndicator,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native'
import FamilyCalendar from '../../ui/FamilyCalendar'
import FamilySelector from '../member/family-selector'

export default function HomePage({loading, name, activeMembers, avatar, events, monthEvents, tasks, todayEvents, totalOnline, upcomingEvents } : HomeProps) {
  const {theme} = useTheme()
  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F0F4F8' }}>
        <ActivityIndicator size="large" color="#005da7" />
      </View>
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* ── Header ── */}
        <View style={[styles.header, {backgroundColor: theme.primary}]}>
          <View style={styles.headerLeft}>
            <View style={[styles.logoBox, {backgroundColor: theme.primaryAlpha}]}>
              <CalendarIcon size={20} color="#ffffff" />
            </View>
            <View>
              <Text style={styles.greeting}>{greetings()},</Text>
              <Text style={styles.userName}>{name?.split(' ')[0]}</Text>
            </View>
          </View>
          <View style={styles.bellButton}>
            <Image
              source={{ uri: avatar }} 
              style={styles.profileImage} 
            />
          </View>
        </View>

        <FamilySelector />
        
        {/* ── Stats ── */}
        <View style={styles.statsGrid}>

          {/* Membros ativos */}
          <View style={[styles.statCard, { backgroundColor: theme.primaryAlpha }]}>
            <View style={styles.statCardHeader}>
              <Activity size={20} color={theme.primary} />
              <View style={[styles.todayBadge, {backgroundColor: theme.primary}]}>
                <Text style={styles.todayBadgeText}>HOJE</Text>
              </View>
            </View>

  <Text style={styles.statLabel}>ONLINE AGORA</Text>

  {activeMembers.length === 0 ? (
    <Text style={[styles.noOnlineText, {color: theme.primary}]}>Só tu estás online</Text>
  ) : (
    <View style={styles.avatarGroup}>
      {activeMembers.slice(0, 3).map((m, i) => (
        <View key={m.id} style={{ position: 'relative' }}>
          {m.avatar_url
            ? <Image
                source={{ uri: m.avatar_url }}
                style={[styles.statAvatar, i > 0 && { marginLeft: -10 }]}
              />
            : <View style={[styles.statAvatar, styles.avatarFallback, i > 0 && { marginLeft: -10 }]}>
                <Text style={[styles.avatarFallbackText, {color: theme.primaryAlpha}]}>
                  {m.name.charAt(0).toUpperCase()}
                </Text>
              </View>
          }
          {/* Ponto verde de online */}
          <View style={styles.onlineDot} />
        </View>
      ))}

      {activeMembers.length > 3 && (
        <View style={[styles.statAvatarMore, { marginLeft: -10, backgroundColor: theme.primary }]}>
          <Text style={styles.statAvatarMoreText}>+{activeMembers.length - 3}</Text>
        </View>
      )}
    </View>
  )}

  {/* Contador */}
  <Text style={styles.onlineCount}>
    {totalOnline === 1 ? 'Só tu' : `${totalOnline} membros online`}
  </Text>
</View>

          {/* Eventos do mês */}
          <View style={[styles.statCard, { backgroundColor: '#FFDCC2' }]}>
            <CalendarIcon size={20} color="#8f4e00" />
            <Text style={styles.statLabel}>EVENTOS DO MÊS</Text>
            <Text style={styles.statValue}>{monthEvents}</Text>
            <Text style={styles.statSub}>
              {monthEvents === 0 ? 'Nenhum evento' :
               monthEvents === 1 ? '1 evento planeado' :
               `${monthEvents} eventos planeados`}
            </Text>
          </View>

        </View>

        {/* ── Calendário ── */}
        <FamilyCalendar
          events={events}
          tasks={tasks}
          onEventPress={(event) => router.push({ pathname: '/event/[id]', params: { id: event.id } })}
          onTaskPress={(task) => router.push({ pathname: '/task/[id]', params: { id: task.id } })}
        />

        {/* ── Próximos eventos ── */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Próximos Eventos</Text>
            <TouchableOpacity onPress={() => router.push('/screens/calendar')}>
              <Text style={[styles.seeAll, {color: theme.primary}]}>VER TUDO</Text>
            </TouchableOpacity>
          </View>

          {upcomingEvents.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>Nenhum evento próximo</Text>
              <TouchableOpacity
                style={styles.emptyButton}
                onPress={() => router.push('/event/create-event')}
              >
                <Plus size={16} color={theme.primary} />
                <Text style={[styles.emptyButtonText, {color: theme.primary}]}>Criar evento</Text>
              </TouchableOpacity>
            </View>
          ) : (
            upcomingEvents.map(event => (
              <TouchableOpacity
                key={event.id}
                style={[styles.eventItem, { borderLeftColor: event.color }]}
                onPress={() => router.push({ pathname: '/event/[id]', params: { id: event.id } })}
                activeOpacity={0.8}
              >
                <View style={[styles.eventDot, { backgroundColor: event.color }]} />
                <View style={styles.eventDetails}>
                  <Text style={styles.eventTitle}>{event.title}</Text>
                  <Text style={styles.eventMeta}>
                    {formatEventDate(event.start_at)} · {formatEventTime(event.start_at)}
                  </Text>
                </View>
                <ChevronRight size={16} color="#CBD5E1" />
              </TouchableOpacity>
            ))
          )}
        </View>

      </ScrollView>

      {/* ── FAB ── */}
      <TouchableOpacity
        style={[styles.fab, {backgroundColor: theme.primary, shadowColor: theme.primary}]}
        onPress={() => router.push('/event/create-event')}
        activeOpacity={0.85}
      >
        <Plus size={26} color="#fff" />
      </TouchableOpacity>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F4F8' },
  scroll:    { paddingBottom: 100 },

  // Header
  header:    { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20, paddingTop: 30 },
  headerLeft:{ flexDirection: 'row', alignItems: 'center', gap: 12 },
  logoBox:   { width: 42, height: 42, borderRadius: 12, backgroundColor: '#005da7', alignItems: 'center', justifyContent: 'center' },
  greeting:  { fontSize: 13, color: '#e2e7ef', fontWeight: '500' },
  userName:  { fontSize: 20, fontWeight: '800', color: '#fff'},
  bellButton:{ width: 44, height: 44, borderRadius: 22, backgroundColor: '#EFF6FF', alignItems: 'center', justifyContent: 'center' },
  bellBadge: { position: 'absolute', top: 10, right: 10, width: 8, height: 8, borderRadius: 4, backgroundColor: '#EF4444', borderWidth: 1.5, borderColor: '#F0F4F8' },
  profileImage: {
    width: '100%',
    height: '100%',
    borderRadius: 60,
  },

  // Stats
  statsGrid:       { flexDirection: 'row', gap: 12, paddingHorizontal: 20, marginVertical: 8 },
  statCard:        { flex: 1, borderRadius: 20, padding: 16, gap: 8 },
  statCardHeader:  { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  todayBadge:      { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  todayBadgeText:  { fontSize: 9, fontWeight: '800', color: '#fff', letterSpacing: 0.5 },
  statLabel:       { fontSize: 10, fontWeight: '700', color: '#374151', letterSpacing: 0.8 },
  statValue:       { fontSize: 32, fontWeight: '800', color: '#8f4e00' },
  statSub:         { fontSize: 11, color: '#92400E' },
  avatarGroup:     { flexDirection: 'row', alignItems: 'center' },
  statAvatar:      { width: 30, height: 30, borderRadius: 15, borderWidth: 2, borderColor: '#fff' },
  avatarFallback:  { backgroundColor: '#BFDBFE', alignItems: 'center', justifyContent: 'center' },
  avatarFallbackText: { fontSize: 12, fontWeight: '700', color: '#005da7' },
  statAvatarMore:  { width: 30, height: 30, borderRadius: 15, backgroundColor: '#005da7', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#fff' },
  statAvatarMoreText: { fontSize: 10, fontWeight: '700', color: '#fff' },

  // Secções
  section:       { paddingHorizontal: 20, marginTop: 16, gap: 10 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle:  { fontSize: 17, fontWeight: '700', color: '#111827' },
  seeAll:        { fontSize: 11, fontWeight: '700', color: '#005da7', letterSpacing: 0.5 },

  // Eventos
  eventItem:    { backgroundColor: '#fff', borderRadius: 14, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12, borderLeftWidth: 4, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  eventDot:     { width: 8, height: 8, borderRadius: 4 },
  eventDetails: { flex: 1, gap: 2 },
  eventTitle:   { fontSize: 14, fontWeight: '600', color: '#111827' },
  eventMeta:    { fontSize: 12, color: '#94A3B8' },

  // Empty
  emptyState:      { backgroundColor: '#fff', borderRadius: 14, padding: 24, alignItems: 'center', gap: 12 },
  emptyText:       { fontSize: 14, color: '#94A3B8' },
  emptyButton:     { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 10, borderWidth: 1.5, borderColor: '#005da7' },
  emptyButtonText: { fontSize: 13, fontWeight: '600', color: '#005da7' },

  // FAB
  fab: { position: 'absolute', bottom: 24, right: 24, width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', shadowOpacity: 0.4, shadowRadius: 12, shadowOffset: { width: 0, height: 6 }, elevation: 8 },
  onlineDot: {
  position: 'absolute',
  bottom: 0,
  right: 0,
  width: 10,
  height: 10,
  borderRadius: 5,
  backgroundColor: '#10B981',
  borderWidth: 2,
  borderColor: '#D4E3FF'
},
noOnlineText: {
  fontSize: 12,
  color: '#005da7',
  fontWeight: '500'
},
onlineCount: {
  fontSize: 11,
  color: '#374151',
  fontWeight: '600'
},
})