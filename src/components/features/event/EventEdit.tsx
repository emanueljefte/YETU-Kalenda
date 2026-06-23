import { useTheme } from '@/src/providers/ThemeContext'
import { EventEditProps } from '@/src/types/event.type'
import { formatDate, formatEventTime } from '@/src/util/formatations'
import DateTimePicker from '@react-native-community/datetimepicker'
import { router } from 'expo-router'
import {
  Bell, CalendarIcon,
  Check,
  ChevronLeft,
  Clock, Users
} from 'lucide-react-native'
import {
  ActivityIndicator,
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text, TextInput, TouchableOpacity,
  View
} from 'react-native'

const COLORS = ['#005da7', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899']

export default function EventEditPage({title, color, date, description, members, onSave, saving, selectedMembers, setColor, setDate, setDescription,setShowDatePicker, setShowTimePicker, setTitle, setVisibility, showDatePicker, showTimePicker, toggleMember, visibility, id} : EventEditProps) {
  const {theme} = useTheme()
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={[styles.header, {backgroundColor: theme.primary}]}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.canGoBack() ? router.back() : router.replace('/(tabs)')}
          >
            <ChevronLeft size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Editar Evento</Text>
        </View>
        <Bell size={22} color="#fff" />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Título */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>TÍTULO</Text>
          <TextInput
            style={styles.input}
            placeholder="Título do evento"
            placeholderTextColor="#94A3B8"
            value={title}
            onChangeText={setTitle}
          />
        </View>

        {/* Data e Hora */}
        <View style={styles.row}>
          <View style={[styles.inputGroup, { flex: 1 }]}>
            <Text style={styles.label}>DATA</Text>
            <TouchableOpacity
              style={styles.inputWithIcon}
              onPress={() => setShowDatePicker(true)}
            >
              <Text style={styles.inputText}>{formatDate(date.toISOString())}</Text>
              <CalendarIcon size={18} color="#005da7" />
            </TouchableOpacity>
          </View>

          <View style={[styles.inputGroup, { flex: 1 }]}>
            <Text style={styles.label}>HORA</Text>
            <TouchableOpacity
              style={styles.inputWithIcon}
              onPress={() => setShowTimePicker(true)}
            >
              <Text style={styles.inputText}>{formatEventTime(date.toISOString())}</Text>
              <Clock size={18} color="#005da7" />
            </TouchableOpacity>
          </View>
        </View>

        {showDatePicker && (
          <DateTimePicker
            value={date}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={(_, selected) => {
              setShowDatePicker(false)
              if (selected) {
                const updated = new Date(selected)
                updated.setHours(date.getHours(), date.getMinutes())
                setDate(updated)
              }
            }}
          />
        )}

        {showTimePicker && (
          <DateTimePicker
            value={date}
            mode="time"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={(_, selected) => {
              setShowTimePicker(false)
              if (selected) setDate(selected)
            }}
          />
        )}

        {/* Visibilidade */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>VISIBILIDADE</Text>
          <View style={styles.visibilityRow}>
            <TouchableOpacity
              style={[styles.visibilityChip, visibility === 'all' && {backgroundColor: theme.primary, borderColor: theme.primaryAlpha}]}
              onPress={() => setVisibility('all')}
            >
              <Users size={16} color={visibility === 'all' ? '#fff' : '#374151'} />
              <Text style={[styles.visibilityChipText, visibility === 'all' && styles.visibilityChipTextActive]}>
                Todos
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.visibilityChip, visibility === 'selected' && {backgroundColor: theme.primary, borderColor: theme.primaryAlpha}]}
              onPress={() => setVisibility('selected')}
            >
              <Check size={16} color={visibility === 'selected' ? '#fff' : '#374151'} />
              <Text style={[styles.visibilityChipText, visibility === 'selected' && styles.visibilityChipTextActive]}>
                Selecionar
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Membros */}
        {visibility === 'selected' && (
          <View style={styles.inputGroup}>
            <Text style={styles.label}>MEMBROS CONVIDADOS</Text>
            <View style={styles.membersGrid}>
              {members
                .filter(m => m.user_id !== id)
                .map(member => {
                  const isSelected = selectedMembers.includes(member.user_id)
                  return (
                    <TouchableOpacity
                      key={member.id}
                      style={[styles.memberChip, isSelected && styles.memberChipActive, ]}
                      onPress={() => toggleMember(member.user_id)}
                      activeOpacity={0.8}
                    >
                      {member.avatar_url
                        ? <Image source={{ uri: member.avatar_url }} style={styles.memberChipAvatar} />
                        : (
                          <View style={[styles.memberChipAvatar, styles.avatarFallback]}>
                            <Text style={styles.avatarFallbackText}>
                              {member.name.charAt(0).toUpperCase()}
                            </Text>
                          </View>
                        )
                      }
                      <Text style={[styles.memberChipName, isSelected && styles.memberChipNameActive]}>
                        {member.name.split(' ')[0]}
                      </Text>
                      {isSelected && (
                        <View style={styles.memberCheck}>
                          <Check size={10} color="#fff" strokeWidth={3} />
                        </View>
                      )}
                    </TouchableOpacity>
                  )
                })
              }
            </View>
          </View>
        )}

        {/* Cor */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>COR</Text>
          <View style={styles.colorsRow}>
            {COLORS.map(c => (
              <TouchableOpacity
                key={c}
                style={[styles.colorDot, { backgroundColor: c }, color === c && styles.colorDotActive]}
                onPress={() => setColor(c)}
              >
                {color === c && <Check size={12} color="#fff" strokeWidth={3} />}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Descrição */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>DESCRIÇÃO</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Detalhes do evento..."
            placeholderTextColor="#94A3B8"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        {/* Botão */}
        <TouchableOpacity
          style={[styles.saveButton, saving && { opacity: 0.7 }]}
          onPress={onSave}
          disabled={saving}
          activeOpacity={0.85}
        >
          {saving
            ? <ActivityIndicator color="#fff" />
            : <Text style={styles.saveButtonText}>Guardar Alterações</Text>
          }
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container:   { flex: 1, backgroundColor: '#F0F4F8' },
  header:      { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, paddingTop: 20 },
  headerLeft:  { flexDirection: 'row', alignItems: 'center', gap: 12 },
  backButton:  { padding: 4 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#fff' },
  scroll:      { padding: 20, gap: 20, paddingBottom: 48 },

  // Inputs
  inputGroup:    { gap: 8 },
  label:         { fontSize: 11, fontWeight: '700', color: '#94A3B8', letterSpacing: 1 },
  input:         { backgroundColor: '#fff', borderRadius: 14, paddingHorizontal: 16, height: 54, fontSize: 15, color: '#111827', borderWidth: 1, borderColor: '#F1F5F9' },
  textArea:      { height: 100, paddingTop: 14 },
  inputWithIcon: { backgroundColor: '#fff', borderRadius: 14, paddingHorizontal: 16, height: 54, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderWidth: 1, borderColor: '#F1F5F9' },
  inputText:     { fontSize: 15, color: '#111827' },
  row:           { flexDirection: 'row', gap: 12 },

  // Visibilidade
  visibilityRow:            { flexDirection: 'row', gap: 10 },
  visibilityChip:           { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, height: 46, borderRadius: 12, borderWidth: 1.5, borderColor: '#E5E7EB', backgroundColor: '#fff' },
  visibilityChipActive:     { backgroundColor: '#005da7', borderColor: '#005da7' },
  visibilityChipText:       { fontSize: 14, fontWeight: '600', color: '#374151' },
  visibilityChipTextActive: { color: '#fff' },

  // Membros
  membersGrid:          { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  memberChip:           { alignItems: 'center', gap: 4, padding: 8, borderRadius: 12, borderWidth: 1.5, borderColor: '#E5E7EB', backgroundColor: '#fff', position: 'relative', minWidth: 64 },
  memberChipActive:     { borderColor: '#005da7', backgroundColor: '#EFF6FF' },
  memberChipAvatar:     { width: 40, height: 40, borderRadius: 20 },
  memberChipName:       { fontSize: 11, fontWeight: '600', color: '#374151' },
  memberChipNameActive: { color: '#005da7' },
  avatarFallback:       { backgroundColor: '#DBEAFE', alignItems: 'center', justifyContent: 'center' },
  avatarFallbackText:   { fontSize: 16, fontWeight: '700', color: '#005da7' },
  memberCheck:          { position: 'absolute', top: 4, right: 4, backgroundColor: '#005da7', borderRadius: 8, padding: 2 },

  // Cores
  colorsRow:      { flexDirection: 'row', gap: 10 },
  colorDot:       { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  colorDotActive: { borderWidth: 3, borderColor: '#fff', shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 4, elevation: 4 },

  // Botão
  saveButton:     { backgroundColor: '#005da7', height: 58, borderRadius: 16, alignItems: 'center', justifyContent: 'center', shadowColor: '#005da7', shadowOpacity: 0.35, shadowRadius: 10, shadowOffset: { width: 0, height: 5 }, elevation: 6 },
  saveButtonText: { color: '#fff', fontSize: 17, fontWeight: '700' },
})