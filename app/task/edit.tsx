// app/task/edit.tsx
import TaskEditPage from '@/src/components/features/task/TaskEdit'
import { Priority, Status } from '@/src/constants/category'
import { useAuth } from '@/src/providers/AuthContext'
import { router, useLocalSearchParams } from 'expo-router'
import { useEffect, useState } from 'react'
import { ActivityIndicator, Alert, View } from 'react-native'
import { useFamily } from '../../src/hooks/useFamily'
import { supabase } from '../../src/lib/supabase'

export default function Index() {
  const { id }      = useLocalSearchParams<{ id: string }>()
  const { profile } = useAuth()
  const { members } = useFamily()

  // Campos
  const [title, setTitle]           = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority]     = useState<Priority>('medium')
  const [status, setStatus]         = useState<Status>('pending')
  const [category, setCategory]     = useState('geral')
  const [assignedTo, setAssignedTo] = useState<string | null>(null)
  const [dueAt, setDueAt]           = useState<Date | null>(null)
  const [urgent, setUrgent]         = useState(false)

  // UI
  const [loading, setLoading]           = useState(true)
  const [saving, setSaving]             = useState(false)
  const [showDatePicker, setShowDatePicker] = useState(false)

  // ── Fetch tarefa ────────────────────────────────────────────

  useEffect(() => {
    if (!id) return
    fetchTask()
  }, [id])

  const fetchTask = async () => {
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('id', id)
      .single()

    if (error || !data) {
      Alert.alert('Erro', 'Tarefa não encontrada.')
      router.back()
      return
    }

    // Verifica permissão
    const canEdit = data.created_by === profile?.id || data.assigned_to === profile?.id
    if (!canEdit) {
      Alert.alert('Sem permissão', 'Não tens permissão para editar esta tarefa.')
      router.back()
      return
    }

    // Preenche os campos
    setTitle(data.title)
    setDescription(data.description ?? '')
    setPriority(data.priority)
    setStatus(data.status)
    setCategory(data.category ?? 'geral')
    setAssignedTo(data.assigned_to)
    setDueAt(data.due_at ? new Date(data.due_at) : null)
    setUrgent(data.priority === 'high')
    setLoading(false)
  }

  // ── Save ────────────────────────────────────────────────────

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Tarefa', 'O título é obrigatório.')
      return
    }

    setSaving(true)

    const { error } = await supabase
      .from('tasks')
      .update({
        title:       title.trim(),
        description: description.trim() || null,
        priority:    urgent ? 'high' : priority,
        status,
        assigned_to: assignedTo,
        due_at:      dueAt?.toISOString() ?? null,
        category
      })
      .eq('id', id)

    setSaving(false)

    if (error) {
      Alert.alert('Erro', error.message)
      return
    }

    Alert.alert('Sucesso', 'Tarefa atualizada!', [
      {
        text: 'OK',
        onPress: () => router.canGoBack() ? router.back() : router.replace('/(tabs)/tasks')
      }
    ])
  }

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
    <TaskEditPage assignedTo={assignedTo} category={category} description={description} dueAt={dueAt} members={members} onSave={handleSave} priority={priority} saving={saving} setAssignedTo={setAssignedTo} setCategory={setCategory} setDescription={setDescription} setDueAt={setDueAt} setPriority={setPriority} setShowDatePicker={setShowDatePicker} setStatus={setStatus} setTitle={setTitle} setUrgent={setUrgent}  showDatePicker={showDatePicker} title={title} urgent={urgent} />
  )
}

