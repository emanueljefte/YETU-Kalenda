import HomePage from "@/src/components/features/tabs/home";
import { useFamily } from "@/src/hooks/useFamily";
import { useOnlineMembers } from "@/src/hooks/useOnlineMembers";
import { supabase } from "@/src/lib/supabase";
import { useAuth } from "@/src/providers/AuthContext";
import { Event } from "@/src/types/event.type";
import { Task } from "@/src/types/task.type";
import { useEffect, useMemo, useState } from "react";


export default function Index() {
  const { profile, familyId } = useAuth()
  const { members }           = useFamily()
  const [events, setEvents]   = useState<Event[]>([])
  const [tasks, setTasks]     = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const { onlineIds }         = useOnlineMembers(familyId)
  const today = new Date()

  useEffect(() => {
    if (!familyId) return
    fetchData()

    // Realtime — atualiza quando há novos eventos ou tarefas
    const channel = supabase
      .channel(`home:${familyId}`)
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
        .select('*')
        .eq('family_id', familyId!)
        .gte('start_at', new Date().toISOString())  // só futuros
        .order('start_at', { ascending: true }),
      supabase
        .from('tasks')
        .select('*')
        .eq('family_id', familyId!)
        .order('due_at', { ascending: true })
    ])

    setEvents(eventsData ?? [] as any)
    setTasks(tasksData ?? [] as any)
    setLoading(false)
  }

  // Membros online (excluindo o próprio)
  const activeMembers = useMemo(() => {
    return members.filter(m =>
      m.user_id !== profile?.id &&
      onlineIds.includes(m.user_id)
    )
  }, [members, onlineIds, profile?.id])

  // Total online incluindo o próprio
  const totalOnline = onlineIds.length

  // Eventos do mês atual
  const monthEvents = useMemo(() => {
    return events.filter(e => {
      const d = new Date(e.start_at)
      return d.getMonth() === today.getMonth() &&
             d.getFullYear() === today.getFullYear()
    }).length
  }, [events])

  // Eventos de hoje para a lista
  const todayEvents = useMemo(() => {
    const todayStr = today.toISOString().split('T')[0]
    return events.filter(e => e.start_at.split('T')[0] === todayStr)
  }, [events])

  // Próximos eventos (excluindo hoje, máx 5)
  const upcomingEvents = useMemo(() => {
    const todayStr = today.toISOString().split('T')[0]
    return events
      .filter(e => e.start_at.split('T')[0] > todayStr)
      .slice(0, 5)
  }, [events])

  return (
    <HomePage activeMembers={activeMembers} events={events} loading={loading} monthEvents={monthEvents} name={profile?.name!} avatar={profile?.avatar_url!} tasks={tasks} todayEvents={todayEvents} totalOnline={totalOnline} upcomingEvents={upcomingEvents} />
  );
}
