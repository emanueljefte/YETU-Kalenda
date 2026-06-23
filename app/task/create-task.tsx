import TaskCreatePage from '@/src/components/features/task/TaskCreate'
import { Priority } from '@/src/constants/category'
import { useAuth } from '@/src/providers/AuthContext'
import { router } from 'expo-router'
import { useState } from 'react'
import { Alert } from 'react-native'
import { useFamily } from '../../src/hooks/useFamily'
import { supabase } from '../../src/lib/supabase'

export default function Index() {
  const { profile, familyId } = useAuth()
  const { members }           = useFamily()

  // Campos
  const [title, setTitle]         = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority]   = useState<Priority>('medium')
  const [category, setCategory]   = useState('geral')
  const [assignedTo, setAssignedTo] = useState<string | null>(null)
  const [dueAt, setDueAt]         = useState<Date | null>(null)
  const [urgent, setUrgent]       = useState(false)
  const [loading, setLoading]     = useState(false)

  // Date picker
  const [showDatePicker, setShowDatePicker] = useState(false)

  // ── Submit ─────────────────────────────────────────────────

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Tarefa', 'O título é obrigatório.')
      return
    }

    setLoading(true)

    const { error } = await supabase
      .from('tasks')
      .insert({
        family_id:   familyId!,
        created_by:  profile!.id,
        assigned_to: assignedTo,
        title:       title.trim(),
        description: description.trim() || null,
        priority:    urgent ? 'high' : priority,
        due_at:      dueAt?.toISOString() ?? null,
        status:      'pending',
        category
      })

    setLoading(false)

    if (error) {
      Alert.alert('Erro', error.message)
      return
    }

    Alert.alert('Sucesso', 'Tarefa criada!', [
      { text: 'OK', onPress: () => router.canGoBack() ? router.back() : router.replace('/(tabs)/tasks') }
    ])
  }

  // ── Render ─────────────────────────────────────────────────

  return (
    <TaskCreatePage assignedTo={assignedTo} category={category} description={description} dueAt={dueAt} loading={loading} members={members} onSave={handleSave} priority={priority} setAssignedTo={setAssignedTo} setCategory={setCategory} setDescription={setDescription} setDueAt={setDueAt} setPriority={setPriority} setShowDatePicker={setShowDatePicker} setTitle={setTitle} setUrgent={setUrgent} showDatePicker={showDatePicker} title={title} urgent={urgent} />
  )
}

