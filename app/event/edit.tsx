import EventEditPage from '@/src/components/features/event/EventEdit'
import { useAuth } from '@/src/providers/AuthContext'
import { Visibility } from '@/src/types/event.type'
import { router, useLocalSearchParams } from 'expo-router'
import { useEffect, useState } from 'react'
import { ActivityIndicator, Alert, View } from 'react-native'
import { useFamily } from '../../src/hooks/useFamily'
import { supabase } from '../../src/lib/supabase'

export default function Index() {
  const { id }              = useLocalSearchParams<{ id: string }>()
  const { profile }         = useAuth()
  const { members }         = useFamily()

  // Campos
  const [title, setTitle]             = useState('')
  const [description, setDescription] = useState('')
  const [date, setDate]               = useState(new Date())
  const [visibility, setVisibility]   = useState<Visibility>('all')
  const [selectedMembers, setSelectedMembers] = useState<string[]>([])
  const [color, setColor]             = useState('#005da7')

  // UI
  const [loading, setLoading]         = useState(true)
  const [saving, setSaving]           = useState(false)
  const [showDatePicker, setShowDatePicker] = useState(false)
  const [showTimePicker, setShowTimePicker] = useState(false)

  useEffect(() => {
    if (!id) return
    fetchEvent()
  }, [id])

  const fetchEvent = async () => {
    const [{ data: eventData }, { data: membersData }] = await Promise.all([
      supabase
        .from('events')
        .select('*')
        .eq('id', id)
        .single(),
      supabase
        .from('event_members')
        .select('user_id')
        .eq('event_id', id)
    ])

    if (!eventData) {
      Alert.alert('Erro', 'Evento não encontrado.')
      router.back()
      return
    }

    // Verifica se é o criador
    if (eventData.created_by !== profile?.id) {
      Alert.alert('Sem permissão', 'Só o criador pode editar este evento.')
      router.back()
      return
    }

    // Preenche os campos
    setTitle(eventData.title)
    setDescription(eventData.description ?? '')
    setDate(new Date(eventData.start_at))
    setVisibility(eventData.visibility)
    setColor(eventData.color ?? '#005da7')
    setSelectedMembers(membersData?.map(m => m.user_id) ?? [])
    setLoading(false)
  }

  // ── Helpers ─────────────────────────────────────────────────
  const toggleMember = (userId: string) => {
    setSelectedMembers(prev =>
      prev.includes(userId)
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    )
  }

  // ── Save ────────────────────────────────────────────────────

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Evento', 'O título é obrigatório.')
      return
    }
    if (visibility === 'selected' && selectedMembers.length === 0) {
      Alert.alert('Evento', 'Seleciona pelo menos um membro.')
      return
    }

    setSaving(true)

    // 1. Atualiza o evento
    const { error } = await supabase
      .from('events')
      .update({
        title:       title.trim(),
        description: description.trim() || null,
        start_at:    date.toISOString(),
        visibility,
        color,
      })
      .eq('id', id)

    if (error) {
      Alert.alert('Erro', error.message)
      setSaving(false)
      return
    }

    // 2. Atualiza os membros convidados
    // Remove os antigos e insere os novos
    await supabase.from('event_members').delete().eq('event_id', id)

    if (visibility === 'selected' && selectedMembers.length > 0) {
      await supabase.from('event_members').insert(
        selectedMembers.map(userId => ({
          event_id: id,
          user_id:  userId
        }))
      )
    }

    setSaving(false)
    Alert.alert('Sucesso', 'Evento atualizado!', [
      {
        text: 'OK',
        onPress: () => router.canGoBack() ? router.back() : router.replace('/(tabs)')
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
    <EventEditPage color={color} date={date} description={description} id={profile?.id!} members={members} onSave={handleSave} saving={saving} selectedMembers={selectedMembers} setColor={setColor} setDate={setDate} setDescription={setDescription} setShowDatePicker={setShowDatePicker} setShowTimePicker={setShowTimePicker} setTitle={setTitle} setVisibility={setVisibility} showDatePicker={showDatePicker} showTimePicker={showTimePicker} title={title} toggleMember={toggleMember} visibility={visibility} />
  )
}
