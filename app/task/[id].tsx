import TaskDetailsPage from '@/src/components/features/task/Task'
import { PRIORITY_COLOR, STATUS_COLOR, STATUS_NEXT } from '@/src/constants/category'
import { useAuth } from '@/src/providers/AuthContext'
import { TaskDetail } from '@/src/types/task.type'
import { router, useLocalSearchParams } from 'expo-router'
import { useEffect, useState } from 'react'
import { ActivityIndicator, Alert, View } from 'react-native'
import { supabase } from '../../src/lib/supabase'

export default function Index() {
  const { id }        = useLocalSearchParams<{ id: string }>()
  const { profile }   = useAuth()

  const [task, setTask]       = useState<TaskDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)
  const [deleting, setDeleting] = useState(false)

  // ── Fetch ───────────────────────────────────────────────────

  useEffect(() => {
    if (!id) return
    fetchTask()
  }, [id])

  const fetchTask = async () => {
    const { data, error } = await supabase
      .from('tasks')
      .select(`
        *,
        creator:profiles!tasks_created_by_fkey(name, avatar_url),
        assignee:profiles!tasks_assigned_to_fkey(name, avatar_url)
      `)
      .eq('id', id)
      .single()

    if (error || !data) {
      Alert.alert('Erro', 'Tarefa não encontrada.')
      router.back()
      return
    }

    setTask(data as any)
    setLoading(false)
  }

  // ── Helpers ─────────────────────────────────────────────────

  const isOwner    = task?.created_by === profile?.id
  const isAssignee = task?.assigned_to === profile?.id
  const canEdit    = isOwner || isAssignee

  const isOverdue = task?.due_at && task.status !== 'done'
    ? new Date(task.due_at) < new Date()
    : false

  

  // ── Actions ─────────────────────────────────────────────────

  const handleStatusChange = async () => {
    if (!task || !canEdit) return
    const nextStatus = STATUS_NEXT[task.status]

    setUpdating(true)
    const { error } = await supabase
      .from('tasks')
      .update({ status: nextStatus })
      .eq('id', id)

    if (!error) setTask(prev => prev ? { ...prev, status: nextStatus } : null)
    setUpdating(false)
  }

  const handleDelete = () => {
    if (!isOwner) return
    Alert.alert(
      'Apagar tarefa',
      'Esta ação não pode ser desfeita.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Apagar',
          style: 'destructive',
          onPress: async () => {
            setDeleting(true)
            await supabase.from('tasks').delete().eq('id', id)
            setDeleting(false)
            router.canGoBack() ? router.back() : router.replace('/(tabs)/tasks')
          }
        }
      ]
    )
  }

  // ── Loading ─────────────────────────────────────────────────

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F0F4F8' }}>
        <ActivityIndicator size="large" color="#005da7" />
      </View>
    )
  }

  if (!task) return null

  const priorityColor = PRIORITY_COLOR[task.priority]
  const statusColor   = STATUS_COLOR[task.status]

  // ── Render ──────────────────────────────────────────────────

  return (
    <TaskDetailsPage canEdit={canEdit} deleting={deleting} id={id} isAssignee={isAssignee} isOverdue={isOverdue} isOwner={isOwner} onDelete={handleDelete} onStatusChange={handleStatusChange} priorityColor={priorityColor} statusColor={statusColor} task={task} updating={updating} />
  )
}

