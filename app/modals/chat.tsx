import ChatPage from '@/src/components/features/member/Chat';
import RenderItemChat from '@/src/components/ui/RenderItemChat';
import { Message } from '@/src/types/member.type';
// import * as NavigationBar from 'expo-navigation-bar';
import { useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, FlatList, TextInput, View } from 'react-native';
import { supabase } from '../../src/lib/supabase';
import { useAuth } from '../../src/providers/AuthContext';

export default function Index() {
  const { userId, name, type } = useLocalSearchParams<{
    userId:   string
    name:     string
    type:     'direct' | 'group'
    
  }>()

  const { profile, familyId } = useAuth()

  const [messages, setMessages]   = useState<Message[]>([])
  const [text, setText]           = useState('')
  const [loading, setLoading]     = useState(true)
  const [sending, setSending]     = useState(false)
  const flatListRef               = useRef<FlatList>(null)
  const inputRef                  = useRef<TextInput>(null)
  const lastMessageId = useRef<string | null>(null)

  // ── Fetch mensagens ─────────────────────────────────────────

const fetchMessages = useCallback(async () => {
  if (!familyId || !profile?.id) return

  setLoading(true)

  if (type === 'group') {
    const { data, error } = await supabase
      .from('messages')
      .select('*, profiles!messages_sender_id_fkey(name, avatar_url)')
      .eq('family_id', familyId)
      .is('receiver_id', null)
      .order('created_at', { ascending: true })

    console.log('grupo data:', data?.length, 'erro:', error)
    setMessages(data ?? [] as any)

  } else {
    // Duas queries separadas — mais fiável
    const [{ data: sent, error: e1 }, { data: received, error: e2 }] = await Promise.all([
      supabase
        .from('messages')
        .select('*, profiles!messages_sender_id_fkey(name, avatar_url)')
        .eq('family_id', familyId)
        .eq('sender_id', profile.id)
        .eq('receiver_id', userId)
        .order('created_at', { ascending: true }),
      supabase
        .from('messages')
        .select('*, profiles!messages_sender_id_fkey(name, avatar_url)')
        .eq('family_id', familyId)
        .eq('sender_id', userId)
        .eq('receiver_id', profile.id)
        .order('created_at', { ascending: true })
    ])

    console.log('sent:', sent?.length, e1)
    console.log('received:', received?.length, e2)

    const combined = [...(sent ?? []), ...(received ?? [])]
      .sort((a, b) =>
        new Date(a.created_at ?? '').getTime() - new Date(b.created_at ?? '').getTime()
      ) as Message[]

    setMessages(combined)
  }

  setLoading(false)
  scrollToBottom()
}, [familyId, userId, type, profile?.id])


// useEffect(() => {
//     if (Platform.OS === 'android') {
//       NavigationBar.setVisibilityAsync('hidden');
//       NavigationBar.setBehaviorAsync('sticky-immersive');
//     }
    
//     return () => {
//       if (Platform.OS === 'android') {
//         NavigationBar.setVisibilityAsync('visible');
//         NavigationBar.setBehaviorAsync('default');
//       }
//     };
//   }, []);

  // ── Realtime ────────────────────────────────────────────────


useEffect(() => {
  if (!familyId || !profile?.id) return

  fetchMessages()

  // Polling a cada 2 segundos — silencioso
  const interval = setInterval(async () => {
    if (!familyId || !profile?.id) return

    let query = supabase
      .from('messages')
      .select('*, profiles!messages_sender_id_fkey(name, avatar_url)')
      .order('created_at', { ascending: true })

    if (type === 'group') {
      query = query
        .eq('family_id', familyId)
        .is('receiver_id', null)
    } else {
      const [{ data: sent }, { data: received }] = await Promise.all([
        supabase
          .from('messages')
          .select('*, profiles!messages_sender_id_fkey(name, avatar_url)')
          .eq('family_id', familyId)
          .eq('sender_id', profile.id)
          .eq('receiver_id', userId)
          .order('created_at', { ascending: true }),
        supabase
          .from('messages')
          .select('*, profiles!messages_sender_id_fkey(name, avatar_url)')
          .eq('family_id', familyId)
          .eq('sender_id', userId)
          .eq('receiver_id', profile.id)
          .order('created_at', { ascending: true })
      ])

      const combined = [...(sent ?? []), ...(received ?? [])]
        .sort((a, b) =>
          new Date(a.created_at ?? '').getTime() - new Date(b.created_at ?? '').getTime()
        ) as Message[]

      // Só atualiza se houver mensagens novas
      const lastId = combined[combined.length - 1]?.id
      if (lastId && lastId !== lastMessageId.current) {
        lastMessageId.current = lastId
        setMessages(combined)
        scrollToBottom()
      }
      return
    }

    const { data } = await query
    if (!data) return

    // Só atualiza se houver mensagens novas
    const lastId = data[data.length - 1]?.id
    if (lastId && lastId !== lastMessageId.current) {
      lastMessageId.current = lastId
      setMessages(data as Message[])
      scrollToBottom()
    }

  }, 2000)

  return () => clearInterval(interval)
}, [familyId, userId, type, profile?.id])

  // ── Helpers ─────────────────────────────────────────────────

  const scrollToBottom = (animated = true) => {
    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated })
    }, 100)
  }

  // ── Send ────────────────────────────────────────────────────

  const handleSend = async () => {
  if (!text.trim() || sending) return

  const content = text.trim()
  setText('')
  setSending(true)

  const { data, error } = await supabase
    .from('messages')
    .insert({
      family_id:   familyId!,
      sender_id:   profile!.id,
      content,
      receiver_id: type === 'direct' ? userId : null
    })
    .select()
    .single()

  console.log('Resultado:', data)
  console.log('Erro:', error)

  setSending(false)
}

  // ── Render item ─────────────────────────────────────────────

  const renderItem = useCallback(({ item: msg, index }: { item: Message; index: number }) => {
    const isOwn   = msg.sender_id === profile?.id
    const prev    = messages[index - 1]
    const next    = messages[index + 1]

    // Mostra separador de data
    const showDate = !prev ||
      new Date(msg.created_at).toDateString() !== new Date(prev.created_at).toDateString()

    // Agrupa mensagens do mesmo remetente (menos de 2min de diferença)
    const isGrouped = prev &&
      prev.sender_id === msg.sender_id &&
      !showDate &&
      new Date(msg.created_at).getTime() - new Date(prev.created_at).getTime() < 120000

    const isLastInGroup = !next ||
      next.sender_id !== msg.sender_id ||
      new Date(next.created_at).getTime() - new Date(msg.created_at).getTime() >= 120000

    return (
      <RenderItemChat isGrouped={isGrouped} isLastInGroup={isLastInGroup} isOwn={isOwn} msg={msg} showDate={showDate} type={type} />
    )
  }, [messages, profile?.id, type])

  // ── Loading ─────────────────────────────────────────────────

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F0F4F8' }}>
        <ActivityIndicator size="large" color="#111518" />
      </View>
    )
  }

  // ── Render ──────────────────────────────────────────────────

  return (
    <ChatPage flatListRef={flatListRef} inputRef={inputRef} messages={messages} name={name} onSend={handleSend} renderItem={renderItem} scrollToBottom={scrollToBottom} sending={sending} setText={setText} text={text} type={type} />
  )
}
