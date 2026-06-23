import FamilyEditPage from '@/src/components/features/family/FamilyEdit'
import { useAuth } from '@/src/providers/AuthContext'
import { router } from 'expo-router'
import { useEffect, useState } from 'react'
import { ActivityIndicator, Alert, View } from 'react-native'
import { supabase } from '../../src/lib/supabase'

export default function Index() {
  const { profile, familyId, refreshFamily } = useAuth()

  const [name, setName]         = useState('')
  const [color, setColor]       = useState('#005da7')
  const [emoji, setEmoji]       = useState('👨‍👩‍👧‍👦')
  const [loading, setLoading]   = useState(true)
  const [saving, setSaving]     = useState(false)
  const [isAdmin, setIsAdmin]   = useState(false)

  // ── Fetch ───────────────────────────────────────────────────

  useEffect(() => {
    if (!familyId) return
    fetchFamily()
  }, [familyId])

  const fetchFamily = async () => {
    const [{ data: familyData }, { data: memberData }] = await Promise.all([
      supabase
        .from('families')
        .select('name, color, emoji')
        .eq('id', familyId!)
        .single(),
      supabase
        .from('family_members')
        .select('role')
        .eq('family_id', familyId!)
        .eq('user_id', profile!.id)
        .single()
    ])

    if (!familyData) {
      Alert.alert('Erro', 'Família não encontrada.')
      router.back()
      return
    }

    if (memberData?.role !== 'admin') {
      Alert.alert('Sem permissão', 'Só os admins podem editar a família.')
      router.back()
      return
    }

    setName(familyData.name)
    setColor(familyData.color ?? '#005da7')
    setEmoji(familyData.emoji ?? '👨‍👩‍👧‍👦')
    setIsAdmin(true)
    setLoading(false)
  }

  // ── Save ────────────────────────────────────────────────────

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('Família', 'O nome é obrigatório.')
      return
    }

    setSaving(true)

    const { error } = await supabase
      .from('families')
      .update({
        name:  name.trim(),
        color,
        emoji,
      })
      .eq('id', familyId!)

    setSaving(false)

    if (error) {
      Alert.alert('Erro', error.message)
      return
    }

    await refreshFamily()

    Alert.alert('Sucesso', 'Família atualizada!', [
      { text: 'OK', onPress: () => router.canGoBack() ? router.back() : router.replace('/(tabs)') }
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
    <FamilyEditPage color={color} emoji={emoji} name={name} onSave={handleSave} saving={saving} setColor={setColor} setEmoji={setEmoji} setName={setName} />
  )
}

