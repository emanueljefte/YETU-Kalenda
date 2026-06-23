import { FAMILY_COLORS, FAMILY_EMOJIS } from '@/src/constants/family_rules'
import { FamilyEditProps } from '@/src/types/family.types'
import { router } from 'expo-router'
import { Check, ChevronLeft, Home } from 'lucide-react-native'
import {
  ActivityIndicator,
  SafeAreaView,
  StyleSheet,
  Text, TextInput, TouchableOpacity,
  View
} from 'react-native'

export default function FamilyEditPage({color, emoji, name, onSave, saving, setEmoji, setName, setColor} : FamilyEditProps) {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: color }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.canGoBack() ? router.back() : router.replace('/(tabs)')}
        >
          <ChevronLeft size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Editar Família</Text>
        <View style={{ width: 32 }} />
      </View>

      {/* Preview */}
      <View style={[styles.preview, { backgroundColor: color }]}>
        <View style={styles.previewEmoji}>
          <Text style={styles.previewEmojiText}>{emoji}</Text>
        </View>
        <Text style={styles.previewName}>{name || 'Nome da família'}</Text>
      </View>

      <View style={styles.scroll}>

        {/* Nome */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>NOME DA FAMÍLIA</Text>
          <View style={styles.inputWrapper}>
            <Home size={18} color="#94A3B8" strokeWidth={1.8} />
            <TextInput
              style={styles.input}
              placeholder="Ex: Família Silva"
              placeholderTextColor="#94A3B8"
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
            />
          </View>
        </View>

        {/* Emoji */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>ÍCONE</Text>
          <View style={styles.emojiGrid}>
            {FAMILY_EMOJIS.map(e => (
              <TouchableOpacity
                key={e}
                style={[styles.emojiChip, emoji === e && { borderColor: color, backgroundColor: color + '15' }]}
                onPress={() => setEmoji(e)}
                activeOpacity={0.8}
              >
                <Text style={styles.emojiText}>{e}</Text>
                {emoji === e && (
                  <View style={[styles.emojiCheck, { backgroundColor: color }]}>
                    <Check size={8} color="#fff" strokeWidth={3} />
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Cor */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>COR</Text>
          <View style={styles.colorGrid}>
            {FAMILY_COLORS.map(c => (
              <TouchableOpacity
                key={c}
                style={[styles.colorDot, { backgroundColor: c }, color === c && styles.colorDotActive]}
                onPress={() => setColor(c)}
                activeOpacity={0.8}
              >
                {color === c && <Check size={14} color="#fff" strokeWidth={3} />}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Botão */}
        <TouchableOpacity
          style={[styles.saveButton, { backgroundColor: color }, saving && { opacity: 0.7 }]}
          onPress={onSave}
          disabled={saving}
          activeOpacity={0.85}
        >
          {saving
            ? <ActivityIndicator color="#fff" />
            : <Text style={styles.saveButtonText}>Guardar Alterações</Text>
          }
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F4F8' },

  // Header
  header:      { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, paddingTop: 30 },
  backButton:  { padding: 4 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#fff' },

  // Preview
  preview:         { alignItems: 'center', paddingVertical: 28, gap: 10 },
  previewEmoji:    { width: 80, height: 80, borderRadius: 24, backgroundColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center' },
  previewEmojiText:{ fontSize: 40 },
  previewName:     { fontSize: 22, fontWeight: '800', color: '#fff' },

  // Content
  scroll: { flex: 1, padding: 20, gap: 20 },

  // Inputs
  inputGroup:   { gap: 8 },
  label:        { fontSize: 11, fontWeight: '700', color: '#94A3B8', letterSpacing: 1 },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: '#fff', borderRadius: 14, paddingHorizontal: 16, height: 54, borderWidth: 1, borderColor: '#F1F5F9' },
  input:        { flex: 1, fontSize: 15, color: '#111827' },

  // Emoji
  emojiGrid:  { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  emojiChip:  { width: 52, height: 52, borderRadius: 14, borderWidth: 2, borderColor: '#E5E7EB', backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', position: 'relative' },
  emojiText:  { fontSize: 24 },
  emojiCheck: { position: 'absolute', top: 2, right: 2, width: 14, height: 14, borderRadius: 7, alignItems: 'center', justifyContent: 'center' },

  // Cores
  colorGrid:      { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  colorDot:       { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  colorDotActive: { borderWidth: 3, borderColor: '#fff', shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 4, elevation: 4 },

  // Botão
  saveButton:     { height: 58, borderRadius: 16, alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 10, shadowOffset: { width: 0, height: 5 }, elevation: 6 },
  saveButtonText: { color: '#fff', fontSize: 17, fontWeight: '700' },
})