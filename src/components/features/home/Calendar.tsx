import { PRIORITY_COLOR, STATUS_LABEL } from '@/src/constants/category'
import { useTheme } from '@/src/providers/ThemeContext'
import { CalendarProps } from '@/src/types/calendar.type'
import { formatEventTime } from '@/src/util/formatations'
import { router } from 'expo-router'
import {
  CalendarIcon, CheckSquare, ChevronLeft, ChevronRight,
  Clock,
  Flag,
  Plus,
  Users
} from 'lucide-react-native'
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text, TouchableOpacity,
  View
} from 'react-native'
import { Calendar, DateData } from 'react-native-calendars'
import FamilySelector from '../member/family-selector'

export default function CalendarPage({activeFilter, filteredEvents, filteredTasks, formatSelectedDay, hasItems, isOverdue, markedDates, selectedDay, setActiveFilter, setSelectedDay, today} : CalendarProps) {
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
          <Text style={styles.headerTitle}>Calendário</Text>
        </View>
      </View>


      <ScrollView showsVerticalScrollIndicator={false}>

      <FamilySelector />

        {/* Calendário */}
        <Calendar
          current={today}
          onDayPress={(day: DateData) => setSelectedDay(day.dateString)}
          markedDates={markedDates}
          markingType="multi-dot"
          theme={{
            backgroundColor:              '#fff',
            calendarBackground:           '#fff',
            textSectionTitleColor:        '#94A3B8',
            selectedDayBackgroundColor:   theme.primary,
            selectedDayTextColor:         '#fff',
            todayTextColor:               theme.primary,
            dayTextColor:                 '#111827',
            textDisabledColor:            '#CBD5E1',
            arrowColor:                   theme.primary,
            monthTextColor:               theme.primaryAlpha,
            textDayFontWeight:            '500',
            textMonthFontWeight:          '700',
            textDayHeaderFontWeight:      '600',
            textDayFontSize:              14,
            textMonthFontSize:            16,
            textDayHeaderFontSize:        12,
          }}
          style={styles.calendar}
        />

        {/* Filtros */}
        <View style={styles.filterRow}>
          {([
            { key: 'all',    label: 'Tudo'     },
            { key: 'events', label: 'Eventos'  },
            { key: 'tasks',  label: 'Tarefas'  },
          ] as { key: typeof activeFilter; label: string }[]).map(f => (
            <TouchableOpacity
              key={f.key}
              style={[styles.filterChip, activeFilter === f.key && {backgroundColor: theme.primary, borderColor: theme.primaryAlpha}]}
              onPress={() => setActiveFilter(f.key)}
            >
              <Text style={[styles.filterChipText, activeFilter === f.key && styles.filterChipTextActive]}>
                {f.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Lista do dia */}
        <View style={styles.daySection}>
          <Text style={styles.dayTitle} numberOfLines={1}>
            {formatSelectedDay(selectedDay)}
          </Text>

          {!hasItems ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>Nenhum evento ou tarefa</Text>
              <View style={styles.emptyActions}>
                <TouchableOpacity
                  style={[styles.emptyButton, {borderColor: theme.primary}]}
                  onPress={() => router.push('/event/create-event')}
                >
                  <CalendarIcon size={14} color={theme.primary} />
                  <Text style={[styles.emptyButtonText, {color: theme.primary}]}>Criar evento</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.emptyButton, {borderColor: theme.primary}]}
                  onPress={() => router.push('/task/create-task')}
                >
                  <CheckSquare size={14} color={theme.primary} />
                  <Text style={[styles.emptyButtonText, {color: theme.primary}]}>Criar tarefa</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <View style={styles.itemsList}>

              {/* Eventos */}
              {filteredEvents.map(event => (
                <TouchableOpacity
                  key={event.id}
                  style={[styles.item, { borderLeftColor: event.color }]}
                  onPress={() => router.push({ pathname: '/event/[id]', params: { id: event.id } })}
                  activeOpacity={0.8}
                >
                  <View style={[styles.itemIcon, { backgroundColor: event.color + '20' }]}>
                    <CalendarIcon size={16} color={event.color} strokeWidth={2} />
                  </View>

                  <View style={styles.itemContent}>
                    <Text style={styles.itemTitle} numberOfLines={1}>{event.title}</Text>
                    <View style={styles.itemMeta}>
                      <Clock size={11} color="#94A3B8" />
                      <Text style={styles.itemMetaText}>{formatEventTime(event.start_at)}</Text>
                      {event.end_at && (
                        <Text style={styles.itemMetaText}>→ {formatEventTime(event.end_at)}</Text>
                      )}
                      <View style={styles.itemMetaDot} />
                      <Users size={11} color="#94A3B8" />
                      <Text style={styles.itemMetaText}>
                        {event.visibility === 'all' ? 'Todos' : 'Selecionados'}
                      </Text>
                    </View>
                  </View>

                  <ChevronRight size={16} color="#CBD5E1" />
                </TouchableOpacity>
              ))}

              {/* Tarefas */}
              {filteredTasks.map(task => {
                const overdue = isOverdue(task)
                const isDone  = task.status === 'done'
                return (
                  <TouchableOpacity
                    key={task.id}
                    style={[
                      styles.item,
                      { borderLeftColor: PRIORITY_COLOR[task.priority] },
                      overdue && styles.itemOverdue,
                      isDone  && styles.itemDone
                    ]}
                    onPress={() => router.push({ pathname: '/task/[id]', params: { id: task.id } })}
                    activeOpacity={0.8}
                  >
                    <View style={[
                      styles.itemIcon,
                      { backgroundColor: PRIORITY_COLOR[task.priority] + '20' }
                    ]}>
                      <CheckSquare
                        size={16}
                        color={isDone ? '#10B981' : PRIORITY_COLOR[task.priority]}
                        strokeWidth={2}
                      />
                    </View>

                    <View style={styles.itemContent}>
                      <Text style={[styles.itemTitle, isDone && styles.itemTitleDone]} numberOfLines={1}>
                        {task.title}
                      </Text>
                      <View style={styles.itemMeta}>
                        <Flag size={11} color={PRIORITY_COLOR[task.priority]} />
                        <Text style={[styles.itemMetaText, { color: PRIORITY_COLOR[task.priority] }]}>
                          {task.priority === 'low' ? 'Baixa' : task.priority === 'medium' ? 'Média' : 'Alta'}
                        </Text>
                        <View style={styles.itemMetaDot} />
                        <Text style={[
                          styles.itemMetaText,
                          overdue && { color: '#EF4444', fontWeight: '600' }
                        ]}>
                          {STATUS_LABEL[task.status]}
                          {overdue ? ' · Vencida' : ''}
                        </Text>
                      </View>
                    </View>

                    <ChevronRight size={16} color="#CBD5E1" />
                  </TouchableOpacity>
                )
              })}

            </View>
          )}
        </View>

      </ScrollView>

      {/* FAB */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push('/event/create-event')}
        activeOpacity={0.85}
      >
        <Plus size={26} color="#fff" />
      </TouchableOpacity>

    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container:    { flex: 1, backgroundColor: '#F0F4F8' },

  // Header
  header:       { backgroundColor: '#005da7', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, paddingTop: 30 },
  headerLeft:   { flexDirection: 'row', alignItems: 'center', gap: 10 },
  headerTitle:  { fontSize: 18, fontWeight: '700', color: '#fff' },
  addButton:    { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  backButton:   { padding: 4 },

  // Calendário
  calendar:     { marginHorizontal: 12, marginTop: 12, borderRadius: 20, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 2 },

  // Filtros
  filterRow:          { flexDirection: 'row', gap: 8, paddingHorizontal: 16, paddingVertical: 12 },
  filterChip:         { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, borderWidth: 1.5, borderColor: '#E5E7EB', backgroundColor: '#fff' },
  filterChipActive:   { backgroundColor: '#005da7', borderColor: '#005da7' },
  filterChipText:     { fontSize: 13, fontWeight: '600', color: '#6B7280' },
  filterChipTextActive: { color: '#fff' },

  // Dia
  daySection:   { paddingHorizontal: 16, paddingBottom: 100, gap: 12 },
  dayTitle:     { fontSize: 17, fontWeight: '700', color: '#111827', textTransform: 'capitalize' },

  // Empty
  emptyState:   { alignItems: 'center', paddingVertical: 32, gap: 16 },
  emptyText:    { fontSize: 14, color: '#94A3B8' },
  emptyActions: { flexDirection: 'row', gap: 10 },
  emptyButton:  { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10, borderWidth: 1.5, borderColor: '#005da7', backgroundColor: '#EFF6FF' },
  emptyButtonText: { fontSize: 12, fontWeight: '600', color: '#005da7' },

  // Items
  itemsList:    { gap: 8 },
  item:         { backgroundColor: '#fff', borderRadius: 14, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12, borderLeftWidth: 4, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  itemOverdue:  { backgroundColor: '#FFF5F5' },
  itemDone:     { opacity: 0.6 },
  itemIcon:     { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  itemContent:  { flex: 1, gap: 4 },
  itemTitle:    { fontSize: 14, fontWeight: '600', color: '#111827' },
  itemTitleDone:{ textDecorationLine: 'line-through', color: '#9CA3AF' },
  itemMeta:     { flexDirection: 'row', alignItems: 'center', gap: 4 },
  itemMetaText: { fontSize: 11, color: '#94A3B8' },
  itemMetaDot:  { width: 3, height: 3, borderRadius: 1.5, backgroundColor: '#CBD5E1', marginHorizontal: 2 },

  // FAB
  fab: { position: 'absolute', bottom: 54, right: 24, width: 56, height: 56, borderRadius: 28, backgroundColor: '#005da7', alignItems: 'center', justifyContent: 'center', shadowColor: '#005da7', shadowOpacity: 0.4, shadowRadius: 12, shadowOffset: { width: 0, height: 6 }, elevation: 8 },
})