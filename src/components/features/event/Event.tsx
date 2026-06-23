import { EventDetail, EventMember } from '@/src/types/event.type'
import { formatDate, formatEventTime } from '@/src/util/formatations'
import { router } from 'expo-router'
import { Bell, Calendar, Check, ChevronLeft, Clock, Edit3, Trash2, Users } from 'lucide-react-native'
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

type EventDetailsProps = {
    event: EventDetail
    isOwner: boolean
    id: string
    deleting: boolean
    isUpcoming: boolean
    recurrenceLabel: Record<string, string>
    members: EventMember[]
    onDelete: () => void
}

export default function EventDetailsPage({event, isOwner, id, deleting, isUpcoming, recurrenceLabel, members, onDelete} : EventDetailsProps) {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: event.color }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.canGoBack() ? router.back() : router.replace('/(tabs)')}
        >
          <ChevronLeft size={24} color="#fff" />
        </TouchableOpacity>

        <View style={styles.headerActions}>
          {isOwner && (
            <>
              <TouchableOpacity
                style={styles.headerAction}
                onPress={() => router.push({ pathname: '/event/edit', params: { id } })}
              >
                <Edit3 size={20} color="#fff" />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.headerAction}
                onPress={onDelete}
                disabled={deleting}
              >
                {deleting
                  ? <ActivityIndicator size="small" color="#fff" />
                  : <Trash2 size={20} color="#fff" />
                }
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Hero */}
        <View style={[styles.hero, { backgroundColor: event.color }]}>
          {isUpcoming && (
            <View style={styles.upcomingBadge}>
              <Bell size={12} color={event.color} />
              <Text style={[styles.upcomingBadgeText, { color: event.color }]}>
                PRÓXIMO
              </Text>
            </View>
          )}
          <Text style={styles.heroTitle}>{event.title}</Text>
          <View style={styles.heroMeta}>
            <Calendar size={14} color="rgba(255,255,255,0.8)" />
            <Text style={styles.heroMetaText}>{formatDate(event.start_at)}</Text>
          </View>
          <View style={styles.heroMeta}>
            <Clock size={14} color="rgba(255,255,255,0.8)" />
            <Text style={styles.heroMetaText}>
              {formatEventTime(event.start_at)}
              {event.end_at && ` → ${formatEventTime(event.end_at)}`}
            </Text>
          </View>
        </View>

        {/* Conteúdo */}
        <View style={styles.content}>

          {/* Descrição */}
          {event.description && (
            <View style={styles.card}>
              <Text style={styles.cardLabel}>DESCRIÇÃO</Text>
              <Text style={styles.description}>{event.description}</Text>
            </View>
          )}

          {/* Detalhes */}
          <View style={styles.card}>
            <Text style={styles.cardLabel}>DETALHES</Text>

            <View style={styles.detailRow}>
              <View style={[styles.detailIcon, { backgroundColor: event.color + '20' }]}>
                <Calendar size={16} color={event.color} />
              </View>
              <View>
                <Text style={styles.detailLabel}>Data</Text>
                <Text style={styles.detailValue}>{formatDate(event.start_at)}</Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <View style={[styles.detailIcon, { backgroundColor: event.color + '20' }]}>
                <Clock size={16} color={event.color} />
              </View>
              <View>
                <Text style={styles.detailLabel}>Hora</Text>
                <Text style={styles.detailValue}>
                  {formatEventTime(event.start_at)}
                  {event.end_at && ` — ${formatEventTime(event.end_at)}`}
                </Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <View style={[styles.detailIcon, { backgroundColor: event.color + '20' }]}>
                <Bell size={16} color={event.color} />
              </View>
              <View>
                <Text style={styles.detailLabel}>Repetição</Text>
                <Text style={styles.detailValue}>
                  {recurrenceLabel[event.recurrence] ?? 'Sem repetição'}
                </Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <View style={[styles.detailIcon, { backgroundColor: event.color + '20' }]}>
                <Users size={16} color={event.color} />
              </View>
              <View>
                <Text style={styles.detailLabel}>Visibilidade</Text>
                <Text style={styles.detailValue}>
                  {event.visibility === 'all' ? 'Todos os membros' : 'Membros selecionados'}
                </Text>
              </View>
            </View>
          </View>

          {/* Criador */}
          <View style={styles.card}>
            <Text style={styles.cardLabel}>CRIADO POR</Text>
            <View style={styles.creatorRow}>
              {(event.profiles as any)?.avatar_url
                ? <Image
                    source={{ uri: (event.profiles as any).avatar_url }}
                    style={styles.creatorAvatar}
                  />
                : <View style={[styles.creatorAvatar, styles.avatarFallback]}>
                    <Text style={styles.avatarFallbackText}>
                      {(event.profiles as any)?.name?.charAt(0).toUpperCase()}
                    </Text>
                  </View>
              }
              <View>
                <Text style={styles.creatorName}>{(event.profiles as any)?.name}</Text>
                {isOwner && (
                  <Text style={styles.creatorYou}>Tu</Text>
                )}
              </View>
            </View>
          </View>

          {/* Membros convidados (só se visibility = 'selected') */}
          {event.visibility === 'selected' && members.length > 0 && (
            <View style={styles.card}>
              <Text style={styles.cardLabel}>CONVIDADOS ({members.length})</Text>
              <View style={styles.membersList}>
                {members.map(m => (
                  <View key={m.user_id} style={styles.memberRow}>
                    {(m.profiles as any)?.avatar_url
                      ? <Image
                          source={{ uri: (m.profiles as any).avatar_url }}
                          style={styles.memberAvatar}
                        />
                      : <View style={[styles.memberAvatar, styles.avatarFallback]}>
                          <Text style={styles.avatarFallbackText}>
                            {(m.profiles as any)?.name?.charAt(0).toUpperCase()}
                          </Text>
                        </View>
                    }
                    <Text style={styles.memberName}>{(m.profiles as any)?.name}</Text>
                    <View style={styles.memberCheck}>
                      <Check size={12} color="#10B981" strokeWidth={3} />
                    </View>
                  </View>
                ))}
              </View>
            </View>
          )}

        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F4F8' },

  // Header
  header:        { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, paddingTop: 20 },
  backButton:    { padding: 4 },
  headerActions: { flexDirection: 'row', gap: 8 },
  headerAction:  { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },

  // Hero
  hero:            { padding: 24, paddingTop: 8, paddingBottom: 32, gap: 8 },
  upcomingBadge:   { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#fff', alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, marginBottom: 4 },
  upcomingBadgeText: { fontSize: 10, fontWeight: '800', letterSpacing: 0.5 },
  heroTitle:       { fontSize: 26, fontWeight: '800', color: '#fff', lineHeight: 32 },
  heroMeta:        { flexDirection: 'row', alignItems: 'center', gap: 6 },
  heroMetaText:    { fontSize: 14, color: 'rgba(255,255,255,0.85)', textTransform: 'capitalize' },

  // Content
  content: { padding: 16, gap: 14, marginTop: -16 },

  // Card
  card:      { backgroundColor: '#fff', borderRadius: 20, padding: 18, gap: 14, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  cardLabel: { fontSize: 11, fontWeight: '700', color: '#94A3B8', letterSpacing: 1 },

  // Descrição
  description: { fontSize: 15, color: '#374151', lineHeight: 22 },

  // Detalhes
  detailRow:   { flexDirection: 'row', alignItems: 'center', gap: 12 },
  detailIcon:  { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  detailLabel: { fontSize: 11, color: '#94A3B8', fontWeight: '600' },
  detailValue: { fontSize: 14, color: '#111827', fontWeight: '600', textTransform: 'capitalize' },

  // Criador
  creatorRow:        { flexDirection: 'row', alignItems: 'center', gap: 12 },
  creatorAvatar:     { width: 44, height: 44, borderRadius: 22 },
  creatorName:       { fontSize: 15, fontWeight: '600', color: '#111827' },
  creatorYou:        { fontSize: 12, color: '#005da7', fontWeight: '600' },
  avatarFallback:    { backgroundColor: '#DBEAFE', alignItems: 'center', justifyContent: 'center' },
  avatarFallbackText:{ fontSize: 16, fontWeight: '700', color: '#005da7' },

  // Membros
  membersList:  { gap: 10 },
  memberRow:    { flexDirection: 'row', alignItems: 'center', gap: 10 },
  memberAvatar: { width: 36, height: 36, borderRadius: 18 },
  memberName:   { flex: 1, fontSize: 14, fontWeight: '600', color: '#111827' },
  memberCheck:  { width: 20, height: 20, borderRadius: 10, backgroundColor: '#D1FAE5', alignItems: 'center', justifyContent: 'center' },

  // Scroll
  scroll: { paddingBottom: 40 },
})