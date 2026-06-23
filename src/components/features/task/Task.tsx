import { PRIORITY_LABEL, STATUS_LABEL, STATUS_NEXT_LABEL } from '@/src/constants/category'
import { TaskDetailsProps } from '@/src/types/task.type'
import { formatDate, formatDueDate } from '@/src/util/formatations'
import { router } from 'expo-router'
import {
  AlertTriangle, Calendar,
  Check,
  CheckSquare,
  ChevronLeft,
  Clock,
  Edit3,
  Flag,
  Trash2,
  User
} from 'lucide-react-native'
import {
  ActivityIndicator,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text, TouchableOpacity,
  View
} from 'react-native'

export default function TaskDetailsPage({canEdit, deleting, id, isAssignee, isOverdue, isOwner, onDelete, onStatusChange, priorityColor, statusColor, task, updating} : TaskDetailsProps) {
  console.log(task);
  
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: priorityColor }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.canGoBack() ? router.back() : router.replace('/(tabs)/tasks')}
        >
          <ChevronLeft size={24} color="#fff" />
        </TouchableOpacity>

        <View style={styles.headerActions}>
          {isOwner && (
            <>
              <TouchableOpacity
                style={styles.headerAction}
                onPress={() => router.push({ pathname: '/task/edit', params: { id } })}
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
        <View style={[styles.hero, { backgroundColor: priorityColor }]}>
          <View style={styles.heroBadges}>
            {/* Status badge */}
            <View style={[styles.badge, { backgroundColor: 'rgba(255,255,255,0.25)' }]}>
              <View style={[styles.badgeDot, { backgroundColor: '#fff' }]} />
              <Text style={styles.badgeText}>{STATUS_LABEL[task.status].toUpperCase()}</Text>
            </View>

            {/* Urgente */}
            {task.priority === 'high' && task.status !== 'done' && (
              <View style={[styles.badge, { backgroundColor: 'rgba(255,255,255,0.25)' }]}>
                <AlertTriangle size={10} color="#fff" />
                <Text style={styles.badgeText}>URGENTE</Text>
              </View>
            )}
          </View>

          <Text style={styles.heroTitle}>{task.title}</Text>

          {task.due_at && (
            <View style={styles.heroMeta}>
              <Clock size={14} color="rgba(255,255,255,0.8)" />
              <Text style={[styles.heroMetaText, isOverdue && { color: '#FEE2E2' }]}>
                {formatDueDate(task.due_at)}
              </Text>
            </View>
          )}
        </View>

        <View style={styles.content}>

          {/* Botão de status */}
          {canEdit && task.status !== 'done' && (
            <TouchableOpacity
              style={[styles.statusButton, { backgroundColor: statusColor }]}
              onPress={onStatusChange}
              disabled={updating}
              activeOpacity={0.85}
            >
              {updating
                ? <ActivityIndicator color="#fff" />
                : <>
                    <Check size={20} color="#fff" strokeWidth={2.5} />
                    <Text style={styles.statusButtonText}>
                      {STATUS_NEXT_LABEL[task.status]}
                    </Text>
                  </>
              }
            </TouchableOpacity>
          )}

          {/* Reabrir (só se concluída e for owner) */}
          {task.status === 'done' && isOwner && (
            <TouchableOpacity
              style={styles.reopenButton}
              onPress={onStatusChange}
              disabled={updating}
            >
              {updating
                ? <ActivityIndicator color="#005da7" />
                : <Text style={styles.reopenButtonText}>Reabrir tarefa</Text>
              }
            </TouchableOpacity>
          )}

          {/* Descrição */}
          {task.description && (
            <View style={styles.card}>
              <Text style={styles.cardLabel}>DESCRIÇÃO</Text>
              <Text style={styles.description}>{task.description}</Text>
            </View>
          )}

          {/* Detalhes */}
          <View style={styles.card}>
            <Text style={styles.cardLabel}>DETALHES</Text>

            {/* Prioridade */}
            <View style={styles.detailRow}>
              <View style={[styles.detailIcon, { backgroundColor: priorityColor + '20' }]}>
                <Flag size={16} color={priorityColor} />
              </View>
              <View>
                <Text style={styles.detailLabel}>Prioridade</Text>
                <Text style={[styles.detailValue, { color: priorityColor }]}>
                  {PRIORITY_LABEL[task.priority]}
                </Text>
              </View>
            </View>

            {/* Status */}
            <View style={styles.detailRow}>
              <View style={[styles.detailIcon, { backgroundColor: statusColor + '20' }]}>
                <CheckSquare size={16} color={statusColor} />
              </View>
              <View>
                <Text style={styles.detailLabel}>Estado</Text>
                <Text style={[styles.detailValue, { color: statusColor }]}>
                  {STATUS_LABEL[task.status]}
                </Text>
              </View>
            </View>

            {/* Prazo */}
            {task.due_at && (
              <View style={styles.detailRow}>
                <View style={[styles.detailIcon, { backgroundColor: isOverdue ? '#FEE2E2' : '#F1F5F9' }]}>
                  <Calendar size={16} color={isOverdue ? '#EF4444' : '#64748B'} />
                </View>
                <View>
                  <Text style={styles.detailLabel}>Prazo</Text>
                  <Text style={[styles.detailValue, isOverdue && { color: '#EF4444' }]}>
                    {formatDate(task.due_at)}
                  </Text>
                </View>
              </View>
            )}

            {/* Criado em */}
            <View style={styles.detailRow}>
              <View style={[styles.detailIcon, { backgroundColor: '#F1F5F9' }]}>
                <Clock size={16} color="#64748B" />
              </View>
              <View>
                <Text style={styles.detailLabel}>Criado em</Text>
                <Text style={styles.detailValue}>{formatDate(task.created_at)}</Text>
              </View>
            </View>
          </View>

          {/* Criador */}
          <View style={styles.card}>
            <Text style={styles.cardLabel}>CRIADO POR</Text>
            <View style={styles.personRow}>
              {task.creator?.avatar_url
                ? <Image source={{ uri: task.creator.avatar_url }} style={styles.personAvatar} />
                : (
                  <View style={[styles.personAvatar, styles.avatarFallback, { backgroundColor: priorityColor + '30' }]}>
                    <Text style={[styles.avatarFallbackText, { color: priorityColor }]}>
                      {task.creator?.name?.charAt(0).toUpperCase()}
                    </Text>
                  </View>
                )
              }
              <View>
                <Text style={styles.personName}>{task.creator?.name}</Text>
                {isOwner && <Text style={[styles.personTag, { color: priorityColor }]}>Tu</Text>}
              </View>
            </View>
          </View>

          {/* Atribuído a */}
          <View style={styles.card}>
            <Text style={styles.cardLabel}>ATRIBUÍDO A</Text>
            {task.assignee
              ? (
                <View style={styles.personRow}>
                  {task.assignee.avatar_url
                    ? <Image source={{ uri: task.assignee.avatar_url }} style={styles.personAvatar} />
                    : (
                      <View style={[styles.personAvatar, styles.avatarFallback]}>
                        <Text style={styles.avatarFallbackText}>
                          {task.assignee.name?.charAt(0).toUpperCase()}
                        </Text>
                      </View>
                    )
                  }
                  <View>
                    <Text style={styles.personName}>{task.assignee.name}</Text>
                    {isAssignee && (
                      <Text style={[styles.personTag, { color: '#005da7' }]}>Tu</Text>
                    )}
                  </View>
                </View>
              )
              : (
                <View style={styles.personRow}>
                  <View style={[styles.personAvatar, styles.avatarFallback, { backgroundColor: '#F1F5F9' }]}>
                    <User size={18} color="#94A3B8" />
                  </View>
                  <Text style={{ fontSize: 14, color: '#94A3B8' }}>Sem responsável</Text>
                </View>
              )
            }
          </View>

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
  hero:          { padding: 24, paddingTop: 8, paddingBottom: 32, gap: 10 },
  heroBadges:    { flexDirection: 'row', gap: 8 },
  badge:         { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  badgeDot:      { width: 6, height: 6, borderRadius: 3 },
  badgeText:     { fontSize: 10, fontWeight: '800', color: '#fff', letterSpacing: 0.5 },
  heroTitle:     { fontSize: 24, fontWeight: '800', color: '#fff', lineHeight: 30 },
  heroMeta:      { flexDirection: 'row', alignItems: 'center', gap: 6 },
  heroMetaText:  { fontSize: 13, color: 'rgba(255,255,255,0.85)' },

  // Content
  content: { padding: 16, gap: 14, marginTop: -16 },

  // Status button
  statusButton:     { height: 54, borderRadius: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 4 },
  statusButtonText: { fontSize: 16, fontWeight: '700', color: '#fff' },
  reopenButton:     { height: 48, borderRadius: 14, borderWidth: 1.5, borderColor: '#005da7', alignItems: 'center', justifyContent: 'center' },
  reopenButtonText: { fontSize: 15, fontWeight: '600', color: '#005da7' },

  // Card
  card:      { backgroundColor: '#fff', borderRadius: 20, padding: 18, gap: 14, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  cardLabel: { fontSize: 11, fontWeight: '700', color: '#94A3B8', letterSpacing: 1 },

  // Descrição
  description: { fontSize: 15, color: '#374151', lineHeight: 22 },

  // Detalhes
  detailRow:   { flexDirection: 'row', alignItems: 'center', gap: 12 },
  detailIcon:  { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  detailLabel: { fontSize: 11, color: '#94A3B8', fontWeight: '600' },
  detailValue: { fontSize: 14, color: '#111827', fontWeight: '600' },

  // Pessoa
  personRow:         { flexDirection: 'row', alignItems: 'center', gap: 12 },
  personAvatar:      { width: 44, height: 44, borderRadius: 22 },
  personName:        { fontSize: 15, fontWeight: '600', color: '#111827' },
  personTag:         { fontSize: 12, fontWeight: '600' },
  avatarFallback:    { backgroundColor: '#DBEAFE', alignItems: 'center', justifyContent: 'center' },
  avatarFallbackText:{ fontSize: 16, fontWeight: '700', color: '#005da7' },

  scroll: { paddingBottom: 40 },
})