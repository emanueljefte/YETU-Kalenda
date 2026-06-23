import NotificationCreatePage from '@/src/components/features/notification/AddNotification'
import { useFamily } from '@/src/hooks/useFamily'
import { supabase } from '@/src/lib/supabase'
import { useAuth } from '@/src/providers/AuthContext'
import { Visibility } from '@/src/types/event.type'
import * as Notifications from 'expo-notifications'
import { router } from 'expo-router'
import { useState } from 'react'
import { Alert } from 'react-native'

export default function Index() {
    const { profile, familyId } = useAuth()
  const { members } = useFamily()

  // Campos do formulário
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [date, setDate] = useState(new Date())
  const [visibility, setVisibility] = useState<Visibility>('all')
  const [selectedMembers, setSelectedMembers] = useState<string[]>([])
  const [color, setColor] = useState('#005da7')
  const [loading, setLoading] = useState(false)

  // Pickers de Controle Visual
  const [showDatePicker, setShowDatePicker] = useState(false)
  const [showTimePicker, setShowTimePicker] = useState(false)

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
  if (!title.trim() || !body.trim()) {
    Alert.alert('Notificação', 'Preenche o título e a mensagem.')
    return
  }
  if (date <= new Date()) {
    Alert.alert('Horário Inválido', 'Escolhe uma data futura.')
    return
  }
  if (visibility === 'selected' && selectedMembers.length === 0) {
    Alert.alert('Notificação', 'Seleciona pelo menos um membro.')
    return
  }

  setLoading(true)

  try {
    // 1. Agenda local (só para o criador)
    await Notifications.scheduleNotificationAsync({
      content: { title: title.trim(), body: body.trim(), sound: true },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: date.getTime()
      },
    })

    // 2. Guarda na BD
    const { data: notification, error } = await supabase
      .from('notifications')
      .insert({
        family_id:  familyId!,
        created_by: profile!.id,
        title:      title.trim(),
        body:       body.trim(),
        trigger_at: date.toISOString(),
        visibility,
        color,
      })
      .select()
      .single()

    if (error || !notification) throw new Error(error?.message)

    // 3. Membros selecionados
    if (visibility === 'selected' && selectedMembers.length > 0) {
      await supabase.from('notification_members').insert(
        selectedMembers.map(userId => ({
          notification_id: notification.id,
          user_id: userId
        }))
      )
    }

    // 4. Envia push para os outros membros
    const { data: fnData, error: fnError } = await supabase.functions.invoke('send-push', {
      body: { notificationId: notification.id }
    })

    console.log('send-push resultado:', fnData)
    console.log('send-push erro:', fnError)

    Alert.alert('Sucesso', 'Alerta criado e enviado!', [
      { text: 'OK', onPress: () => router.canGoBack() ? router.back() : router.replace('/(tabs)') }
    ])

  } catch (err: any) {
    Alert.alert('Erro', err.message ?? 'Erro ao criar notificação.')
  } finally {
    setLoading(false)
  }
}
  return (
    <NotificationCreatePage body={body} color={color} date={date} id={profile?.id!} loading={loading} members={members} onCreate={handleCreate} selectedMembers={selectedMembers} setBody={setBody} setColor={setColor} setDate={setDate} setShowDatePicker={setShowDatePicker} setShowTimePicker={setShowTimePicker} setTitle={setTitle} setVisibility={setVisibility} showDatePicker={showDatePicker} showTimePicker={showTimePicker} title={title} toggleMember={toggleMember} visibility={visibility} />
  )
}
