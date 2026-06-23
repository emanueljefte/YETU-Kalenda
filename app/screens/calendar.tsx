import CalendarPage from '@/src/components/features/home/Calendar'
import { PRIORITY_COLOR } from '@/src/constants/category'
import { useAuth } from '@/src/providers/AuthContext'
import { Event } from '@/src/types/event.type'
import { Task } from '@/src/types/task.type'
import { useEffect, useMemo, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { MarkedDates } from 'react-native-calendars/src/types'
import { supabase } from '../../src/lib/supabase'

export default function Index() {
  const { familyId } = useAuth()

  const [events, setEvents]   = useState<Event[]>([])
  const [tasks, setTasks]     = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedDay, setSelectedDay] = useState(
    new Date().toISOString().split('T')[0]
  )
  const [activeFilter, setActiveFilter] = useState<'all' | 'events' | 'tasks'>('all')

  const today = new Date().toISOString().split('T')[0]

  // ── Fetch ───────────────────────────────────────────────────

  useEffect(() => {
    if (!familyId) return
    fetchData()

    const channel = supabase
      .channel(`calendar:${familyId}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'events',
        filter: `family_id=eq.${familyId}` }, fetchData)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'tasks',
        filter: `family_id=eq.${familyId}` }, fetchData)
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [familyId])

  const fetchData = async () => {
    const [{ data: eventsData }, { data: tasksData }] = await Promise.all([
      supabase
        .from('events')
        .select('id, title, start_at, end_at, color, visibility, description')
        .eq('family_id', familyId!)
        .order('start_at', { ascending: true }),
      supabase
        .from('tasks')
        .select('id, title, due_at, status, priority, assigned_to')
        .eq('family_id', familyId!)
        .not('due_at', 'is', null)
        .order('due_at', { ascending: true })
    ])

    setEvents(eventsData ?? [] as any)
    setTasks(tasksData ?? [] as any)
    setLoading(false)
  }

  // ── Marked dates ────────────────────────────────────────────

  const markedDates: MarkedDates = useMemo(() => {
    const marks: MarkedDates = {}

    events.forEach(event => {
      const day = event.start_at.split('T')[0]
      marks[day] = {
        ...marks[day],
        dots: [
          ...(marks[day]?.dots ?? []),
          { key: `event-${event.id}`, color: event.color }
        ]
      }
    })

    tasks.forEach(task => {
      if (!task.due_at) return
      const day = task.due_at.split('T')[0]
      marks[day] = {
        ...marks[day],
        dots: [
          ...(marks[day]?.dots ?? []),
          { key: `task-${task.id}`, color: PRIORITY_COLOR[task.priority] }
        ]
      }
    })

    // Dia selecionado
    marks[selectedDay] = {
      ...marks[selectedDay],
      selected:      true,
      selectedColor: '#005da7',
    }

    // Hoje — se diferente do selecionado
    if (selectedDay !== today) {
      marks[today] = {
        ...marks[today],
        marked:   true,
        dotColor: '#005da7',
      }
    }

    return marks
  }, [events, tasks, selectedDay, today])

  // ── Itens do dia selecionado ─────────────────────────────────

  const dayEvents = useMemo(() =>
    events.filter(e => e.start_at.split('T')[0] === selectedDay),
    [events, selectedDay]
  )

  const dayTasks = useMemo(() =>
    tasks.filter(t => t.due_at?.split('T')[0] === selectedDay),
    [tasks, selectedDay]
  )

  const filteredEvents = activeFilter === 'tasks'  ? [] : dayEvents
  const filteredTasks  = activeFilter === 'events' ? [] : dayTasks
  const hasItems       = filteredEvents.length > 0 || filteredTasks.length > 0

  // ── Helpers ─────────────────────────────────────────────────

  const formatSelectedDay = (day: string) => {
    if (day === today) return 'Hoje'
    const date = new Date(day + 'T12:00:00')
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    if (day === tomorrow.toISOString().split('T')[0]) return 'Amanhã'
    return date.toLocaleDateString('pt-BR', {
      weekday: 'long', day: 'numeric', month: 'long'
    })
  }

  const isOverdue = (task: Task) =>
    task.due_at!.split('T')[0] < today && task.status !== 'done'

  // ── Loading ─────────────────────────────────────────────────

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F0F4F8' }}>
        <ActivityIndicator size="large" color="#005da7" />
      </View>
    )
  }

  // ── Render ──────────────────────────────────────────────────

  return (
    <CalendarPage activeFilter={activeFilter} filteredEvents={filteredEvents} filteredTasks={filteredTasks} formatSelectedDay={formatSelectedDay} hasItems={hasItems} isOverdue={isOverdue} markedDates={markedDates} selectedDay={selectedDay} setActiveFilter={setActiveFilter} setSelectedDay={setSelectedDay} today={today} />
  )
}

