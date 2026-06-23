import { useTheme } from '@/src/providers/ThemeContext'
import { SetupFamilyProps } from '@/src/types/family.types'
import { ActivityIndicator, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'



export default function SetupFamilyPage({name, loading, setName, onCreate,} : SetupFamilyProps) {
  const {theme} = useTheme()
  return (
    <View style={styles.container}>
      <Text style={[styles.title, {color: theme.primary}]}>Criar a tua Família</Text>
      <Text style={styles.subtitle}>
        Dá um nome à tua família para começar a organizar o dia a dia.
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Ex: Família Silva"
        placeholderTextColor="#94A3B8"
        value={name}
        onChangeText={setName}
        autoCapitalize="words"
      />

      <TouchableOpacity
        style={[styles.button, {backgroundColor: theme.primary}]}
        onPress={onCreate}
        disabled={loading}
        activeOpacity={0.85}
      >
        {loading
          ? <ActivityIndicator color={theme.primary} />
          : <Text style={styles.buttonText}>Criar Família →</Text>
        }
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container:  { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#F0F4F8', gap: 16 },
  title:      { fontSize: 26, fontWeight: '800', textAlign: 'center' },
  subtitle:   { fontSize: 15, color: '#6B7280', textAlign: 'center', lineHeight: 22 },
  input:      { backgroundColor: '#fff', borderRadius: 14, paddingHorizontal: 16, height: 54, fontSize: 15, color: '#111827' },
  button:     { height: 58, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  buttonText: { color: '#fff', fontSize: 17, fontWeight: '700' },
})