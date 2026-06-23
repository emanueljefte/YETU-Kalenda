import SetupFamilyPage from '@/src/components/features/auth/SetupFamily'
import { useAuth } from '@/src/providers/AuthContext'
import { router } from 'expo-router'
import { useState } from 'react'
import { ActivityIndicator, Alert, View } from 'react-native'
import { createFamily } from '../../src/lib/family'

export default function Index() {
  const { profile, refreshFamily } = useAuth()
  const [familyName, setFamilyName] = useState('')
  const [loading, setLoading]       = useState(false)

const handleCreate = async () => {
  if (!familyName.trim()) {
    Alert.alert('Família', 'Escolhe um nome para a tua família.')
    return
  }
  if (!profile) return

  setLoading(true)
  const res = await createFamily(familyName.trim())
  setLoading(false)

  if (!res.success) {
    Alert.alert('Erro', res.msg ?? 'Erro ao criar família.')
    return
  }
  await refreshFamily()
  router.replace('/(tabs)')
}

if (!profile) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator size="large" color="#005da7" />
    </View>
  )
}

  return (
    <SetupFamilyPage loading={loading} name={familyName} setName={setFamilyName} onCreate={handleCreate} />
  )
}

