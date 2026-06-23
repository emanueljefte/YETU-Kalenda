// app/(tabs)/tasks.tsx
import TasksPage from '@/src/components/features/tabs/tasks'
import TaskItemView from '@/src/components/ui/TaskItem'
import { useAuth } from '@/src/providers/AuthContext'
import { Task } from '@/src/types/task.type'
import { useEffect, useMemo, useState } from 'react'
import { useFamily } from '../../src/hooks/useFamily'
import { supabase } from '../../src/lib/supabase'

export type FilterMode = 'all' | 'pending' | 'done' | 'by_date'

export default function Index() {
  const { profile, familyId } = useAuth()
  const { members }           = useFamily()
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null)
  const [tasks, setTasks]           = useState<Task[]>([])
  const [loading, setLoading]       = useState(true)
  const [filterMode, setFilterMode] = useState<FilterMode>('all')
  const [memberFilter, setMemberFilter]       = useState<string | null>(null)
  const [showMemberSelector, setShowMemberSelector] = useState(false)
  const [taskToDelete, setTaskToDelete]       = useState<string | null>(null)
  const [togglingId, setTogglingId]           = useState<string | null>(null)

  // ── Fetch ──────────────────────────────────────────────────

  useEffect(() => {
    if (!familyId) return
    fetchTasks()

    const channel = supabase
      .channel(`tasks:${familyId}`)
      .on('postgres_changes', {
        event: '*', schema: 'public', table: 'tasks',
        filter: `family_id=eq.${familyId}`
      }, fetchTasks)
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [familyId])

  const fetchTasks = async () => {
    const { data } = await supabase
      .from('tasks')
      .select('*')
      .eq('family_id', familyId!)
      .order('created_at', { ascending: false })

    setTasks(data ?? [] as any)
    setLoading(false)
  }

  // ── Filtros ────────────────────────────────────────────────

  const filteredTasks = useMemo(() => {
    let list = [...tasks]

    if (memberFilter) {
      list = list.filter(t => t.assigned_to === memberFilter)
    }

    if (categoryFilter) {
    list = list.filter(t => t.category === categoryFilter)
  }

    switch (filterMode) {
      case 'pending': return list.filter(t => t.status !== 'done')
      case 'done':    return list.filter(t => t.status === 'done')
      default:        return list
    }
  }, [tasks, filterMode, memberFilter, categoryFilter])
  
  // Agrupado por categoria
  const tasksByCategory = useMemo(() => {
  const groups: Record<string, Task[]> = {}
  filteredTasks.forEach(task => {
    const cat = task.category ?? 'geral'
    if (!groups[cat]) groups[cat] = []
    groups[cat].push(task)
  })
  return groups
}, [filteredTasks])

  // Agrupado por data (para o filtro by_date)
  const tasksByDate = useMemo(() => {
    const groups: Record<string, Task[]> = {}
    filteredTasks.forEach(task => {
      const key = task.due_at
        ? new Date(task.due_at).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })
        : 'Sem prazo'
      if (!groups[key]) groups[key] = []
      groups[key].push(task)
    })
    return groups
  }, [filteredTasks])

  // Progresso semanal
  const weeklyProgress = useMemo(() => {
    const weekAgo = new Date()
    weekAgo.setDate(weekAgo.getDate() - 7)
    const weekTasks = tasks.filter(t => new Date(t.created_at) >= weekAgo)
    const done      = weekTasks.filter(t => t.status === 'done').length
    const total     = weekTasks.length
    return { done, total, percent: total > 0 ? Math.round((done / total) * 100) : 0 }
  }, [tasks])

  // ── Helpers ────────────────────────────────────────────────

  const getMember = (userId: string) =>
    members.find(m => m.user_id === userId)

  const isOverdue = (task: Task) => {
    if (!task.due_at || task.status === 'done') return false
    return new Date(task.due_at) < new Date()
  }

  const canEditTaskItem = (task: Task) => {
    const isOwner    = task?.created_by === profile?.id
    const isAssignee = task?.assigned_to === profile?.id
    return isOwner || isAssignee
  }

  // ── Actions ────────────────────────────────────────────────

  const handleToggle = async (task: Task) => {
    const nextStatus = task.status === 'done' ? 'pending' : 'done'
    setTogglingId(task.id)

    await supabase
      .from('tasks')
      .update({ status: nextStatus })
      .eq('id', task.id)

    setTogglingId(null)
  }

  const handleDelete = async (id: string) => {
    await supabase.from('tasks').delete().eq('id', id)
    setTaskToDelete(null)
  }

  // ── Task Item ──────────────────────────────────────────────

  const TaskItem = ({ task }: { task: Task }) => {
    const assignedMember = task.assigned_to ? getMember(task.assigned_to) : null
    const overdue        = isOverdue(task)
    const canEdit        = canEditTaskItem(task)
    const isDone         = task.status === 'done'
    const isToggling     = togglingId === task.id
  
    return (
      <TaskItemView assignedMember={assignedMember} isDone={isDone} isToggling={isToggling} onToggle={handleToggle} overdue={overdue} setTaskToDelete={setTaskToDelete} task={task} canEdit={canEdit} />
    )
  }

  return (
    <TasksPage TaskItem={TaskItem} categoryFilter={categoryFilter} filterMode={filterMode} getMember={getMember} loading={loading} memberFilter={memberFilter} members={members} onDelete={handleDelete} setCategoryFilter={setCategoryFilter} setFilterMode={setFilterMode} setMemberFilter={setMemberFilter} setShowMemberSelector={setShowMemberSelector} setTaskToDelete={setTaskToDelete} showMemberSelector={showMemberSelector} taskToDelete={taskToDelete} tasksByCategory={tasksByCategory} weeklyProgress={weeklyProgress} />
  )
  
}
