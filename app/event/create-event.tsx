import EventCreatePage from '@/src/components/features/event/EventCreate'
import { useFamily } from '@/src/hooks/useFamily'
import { supabase } from '@/src/lib/supabase'
import { useAuth } from '@/src/providers/AuthContext'
import { router } from 'expo-router'
import { useState } from 'react'
import { Alert } from 'react-native'

type Visibility = 'all' | 'selected'

export default function CreateEventPage() {
  const { profile, familyId } = useAuth()
  const { members }           = useFamily()

  // Campos do formulário
  const [title, setTitle]             = useState('')
  const [description, setDescription] = useState('')
  const [date, setDate]               = useState(new Date())
  const [visibility, setVisibility]   = useState<Visibility>('all')
  const [selectedMembers, setSelectedMembers] = useState<string[]>([])
  const [color, setColor]             = useState('#005da7')
  const [loading, setLoading]         = useState(false)

  // Pickers
  const [showDatePicker, setShowDatePicker] = useState(false)
  const [showTimePicker, setShowTimePicker] = useState(false)
  const [showMembers, setShowMembers]       = useState(false)

  // ── Helpers ────────────────────────────────────────────────

  const toggleMember = (userId: string) => {
    setSelectedMembers(prev =>
      prev.includes(userId)
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    )
  }

  // ── Submit ─────────────────────────────────────────────────

  const handleCreate = async () => {
    if (!title.trim()) {
      Alert.alert('Evento', 'O título é obrigatório.')
      return
    }
    if (visibility === 'selected' && selectedMembers.length === 0) {
      Alert.alert('Evento', 'Seleciona pelo menos um membro.')
      return
    }

    setLoading(true)

    // 1. Cria o evento
    const { data: event, error } = await supabase
      .from('events')
      .insert({
        family_id:   familyId!,
        created_by:  profile!.id,
        title:       title.trim(),
        description: description.trim() || null,
        start_at:    date.toISOString(),
        visibility,
        color,
      })
      .select()
      .single()

    if (error || !event) {
      Alert.alert('Erro', error?.message ?? 'Erro ao criar evento.')
      setLoading(false)
      return
    }

    // 2. Se for 'selected', insere os membros convidados
    if (visibility === 'selected' && selectedMembers.length > 0) {
      await supabase.from('event_members').insert(
        selectedMembers.map(userId => ({
          event_id: event.id,
          user_id:  userId
        }))
      )
    }

    setLoading(false)
    Alert.alert('Sucesso', 'Evento criado!', [
      { text: 'OK', onPress: () => router.canGoBack() ? router.back() : router.replace('/(tabs)') }
    ])
  }

  // ── Render ─────────────────────────────────────────────────

  return (
    <EventCreatePage color={color} date={date} description={description} id={profile?.id!} loading={loading} members={members} onCreate={handleCreate} selectedMembers={selectedMembers} setColor={setColor} setDate={setDate} setDescription={setDescription} setShowDatePicker={setShowDatePicker} setShowMembers={setShowMembers} setShowTimePicker={setShowTimePicker} setTitle={setTitle} setVisibility={setVisibility} showDatePicker={showDatePicker} showTimePicker={showTimePicker} title={title} toggleMember={toggleMember} visibility={visibility}  />
  )
}