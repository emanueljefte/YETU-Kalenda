import EventDetailsPage from '@/src/components/features/event/Event'
import { useAuth } from '@/src/providers/AuthContext'
import { EventDetail, EventMember } from '@/src/types/event.type'
import { router, useLocalSearchParams } from 'expo-router'
import { useEffect, useState } from 'react'
import {
  ActivityIndicator, Alert,
  Text, TouchableOpacity,
  View
} from 'react-native'
import { supabase } from '../../src/lib/supabase'

export default function Index() {
  const { id }            = useLocalSearchParams<{ id: string }>()
  const { profile }       = useAuth()

  const [event, setEvent]     = useState<EventDetail | null>(null)
  const [members, setMembers] = useState<EventMember[]>([])
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(false)

  // ── Fetch ───────────────────────────────────────────────────

  useEffect(() => {
    if (!id) return
    fetchEvent()
  }, [id])

  const fetchEvent = async () => {
    const [{ data: eventData }, { data: membersData }] = await Promise.all([
      supabase
        .from('events')
        .select('*, profiles!events_created_by_fkey(name, avatar_url)')
        .eq('id', id)
        .single(),
      supabase
        .from('event_members')
        .select('user_id, profiles(name, avatar_url)')
        .eq('event_id', id)
    ])

    setEvent(eventData as any)
    setMembers(membersData ?? [])
    setLoading(false)
  }

  // ── Helpers ─────────────────────────────────────────────────

  const isOwner = event?.created_by === profile?.id

  const isUpcoming = event
    ? new Date(event.start_at) > new Date()
    : false

  const recurrenceLabel: Record<string, string> = {
    none:    'Sem repetição',
    daily:   'Diariamente',
    weekly:  'Semanalmente',
    monthly: 'Mensalmente'
  }

  // ── Actions ─────────────────────────────────────────────────

  const handleDelete = () => {
    Alert.alert(
      'Apagar evento',
      'Esta ação não pode ser desfeita.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Apagar',
          style: 'destructive',
          onPress: async () => {
            setDeleting(true)
            await supabase.from('events').delete().eq('id', id)
            setDeleting(false)
            router.canGoBack() ? router.back() : router.replace('/(tabs)')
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

  if (!event) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 }}>
        <Text style={{ fontSize: 16, color: '#6B7280' }}>Evento não encontrado</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={{ color: '#005da7', fontWeight: '700' }}>Voltar</Text>
        </TouchableOpacity>
      </View>
    )
  }

  // ── Render ──────────────────────────────────────────────────

  return (
    <EventDetailsPage deleting={deleting} event={event} id={id} isOwner={isOwner} isUpcoming={isUpcoming} members={members} onDelete={handleDelete} recurrenceLabel={recurrenceLabel} />
  )
}

