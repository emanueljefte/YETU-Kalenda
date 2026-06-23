import { PRIORITY_COLOR, STATUS_LABEL } from '@/src/constants/category'
import { useTheme } from '@/src/providers/ThemeContext'
import { Event } from '@/src/types/event.type'
import { Task } from '@/src/types/task.type'
import { formatEventTime } from '@/src/util/formatations'
import { Calendar as CalendarIcon, CheckSquare, ChevronRight } from 'lucide-react-native'
import { useMemo, useState } from 'react'
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { Calendar, DateData } from 'react-native-calendars'

type Props = {
  events: Event[]
  tasks: Task[]
  onEventPress: (event: Event) => void
  onTaskPress: (task: Task) => void
}

export default function FamilyCalendar({ events, tasks, onEventPress, onTaskPress }: Props) {
  const {theme} = useTheme()
  const today = new Date().toISOString().split('T')[0]
  const [selectedDay, setSelectedDay] = useState(today)

  // Monta os marked dates para o calendário
  const markedDates = useMemo(() => {
    const marks: Record<string, any> = {}

    // Marca eventos
    events.forEach(event => {
      const day = event.start_at.split('T')[0]
      marks[day] = {
        ...marks[day],
        dots: [
          ...(marks[day]?.dots ?? []),
          { key: event.id, color: event.color }
        ]
      }
    })

    // Marca tarefas com prazo
    tasks.forEach(task => {
      if (!task.due_at) return
      const day = task.due_at.split('T')[0]
      marks[day] = {
        ...marks[day],
        dots: [
          ...(marks[day]?.dots ?? []),
          { key: task.id, color: PRIORITY_COLOR[task.priority] }
        ]
      }
    })

    // Dia selecionado
    marks[selectedDay] = {
      ...marks[selectedDay],
      selected: true,
      selectedColor: theme.primary,
    }

    // Hoje (se não for o selecionado)
    if (selectedDay !== today) {
      marks[today] = {
        ...marks[today],
        marked: true,
        dotColor: theme.primary,
      }
    }

    return marks
  }, [events, tasks, selectedDay, today])

  // Filtra itens do dia selecionado
  const dayEvents = events.filter(e => e.start_at.split('T')[0] === selectedDay)
  const dayTasks  = tasks.filter(t => t.due_at?.split('T')[0] === selectedDay)

  const hasItems = dayEvents.length > 0 || dayTasks.length > 0

  const formatSelectedDay = (day: string) => {
    const date = new Date(day + 'T12:00:00')
    if (day === today) return 'Hoje'
    return date.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })
  }

  return (
    <View style={styles.container}>
      {/* Calendário */}
      <Calendar
        current={today}
        onDayPress={(day: DateData) => setSelectedDay(day.dateString)}
        markedDates={markedDates}
        markingType="multi-dot"
        theme={{
          backgroundColor:          '#ffffff',
          calendarBackground:       '#ffffff',
          textSectionTitleColor:    '#94A3B8',
          selectedDayBackgroundColor: theme.primary,
          selectedDayTextColor:     '#ffffff',
          todayTextColor:           theme.primary,
          dayTextColor:             '#111827',
          textDisabledColor:        '#CBD5E1',
          dotColor:                 theme.primary,
          selectedDotColor:         '#ffffff',
          arrowColor:               theme.primary,
          monthTextColor:           theme.primaryDark,
          textDayFontWeight:        '500',
          textMonthFontWeight:      '700',
          textDayHeaderFontWeight:  '600',
          textDayFontSize:          14,
          textMonthFontSize:        16,
          textDayHeaderFontSize:    12,
        }}
        style={styles.calendar}
      />

      {/* Lista do dia selecionado */}
      <View style={styles.daySection}>
        <Text style={styles.dayTitle}>
          {formatSelectedDay(selectedDay)}
        </Text>

        {!hasItems && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>Nenhum evento ou tarefa</Text>
          </View>
        )}

        <ScrollView showsVerticalScrollIndicator={false} style={{ gap: 8 }}>

          {/* Eventos */}
          {dayEvents.map(event => (
            <TouchableOpacity
              key={event.id}
              style={styles.item}
              onPress={() => onEventPress(event)}
              activeOpacity={0.8}
            >
              <View style={[styles.itemAccent, { backgroundColor: event.color }]} />
              <View style={styles.itemIcon}>
                <CalendarIcon width={16} height={16} color={event.color} strokeWidth={2} />
              </View>
              <View style={styles.itemContent}>
                <Text style={styles.itemTitle}>{event.title}</Text>
                <Text style={styles.itemSub}>{formatEventTime(event.start_at)}</Text>
              </View>
              <ChevronRight width={16} height={16} color="#CBD5E1" />
            </TouchableOpacity>
          ))}

          {/* Tarefas */}
          {dayTasks.map(task => (
            <TouchableOpacity
              key={task.id}
              style={[styles.item, task.status === 'done' && styles.itemDone]}
              onPress={() => onTaskPress(task)}
              activeOpacity={0.8}
            >
              <View style={[styles.itemAccent, { backgroundColor: PRIORITY_COLOR[task.priority] }]} />
              <View style={styles.itemIcon}>
                <CheckSquare
                  width={16}
                  height={16}
                  color={PRIORITY_COLOR[task.priority]}
                  strokeWidth={2}
                />
              </View>
              <View style={styles.itemContent}>
                <Text style={[styles.itemTitle, task.status === 'done' && styles.itemTitleDone]}>
                  {task.title}
                </Text>
                <Text style={styles.itemSub}>{STATUS_LABEL[task.status]}</Text>
              </View>
              <ChevronRight width={16} height={16} color="#CBD5E1" />
            </TouchableOpacity>
          ))}

        </ScrollView>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F4F8',
  },
  calendar: {
    borderRadius: 20,
    marginHorizontal: 16,
    marginTop: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },

  // Lista do dia
  daySection: {
    flex: 1,
    marginTop: 20,
    paddingHorizontal: 16,
    gap: 10,
  },
  dayTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
    textTransform: 'capitalize',
    marginBottom: 4,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  emptyText: {
    fontSize: 14,
    color: '#94A3B8',
  },

  // Item (evento ou tarefa)
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    marginBottom: 8,
    gap: 12,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  itemDone: {
    opacity: 0.5,
  },
  itemAccent: {
    width: 3,
    height: 36,
    borderRadius: 99,
  },
  itemIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemContent: {
    flex: 1,
    gap: 2,
  },
  itemTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  itemTitleDone: {
    textDecorationLine: 'line-through',
    color: '#9CA3AF',
  },
  itemSub: {
    fontSize: 12,
    color: '#94A3B8',
  },
})