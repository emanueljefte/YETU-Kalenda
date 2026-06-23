import { COLORS } from '@/src/theme/constants'
import { EventCreateProps } from '@/src/types/event.type'
import { formatDate, formatEventTime } from '@/src/util/formatations'
import DateTimePicker from '@react-native-community/datetimepicker'
import { router } from 'expo-router'
import {
    Bell, CalendarIcon,
    Check,
    ChevronDown,
    ChevronLeft,
    Clock,
    PartyPopper,
    Plus,
    Users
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

export default function EventCreatePage({color, date, description, id, members, onCreate, selectedMembers, setColor, setDate, setDescription, setShowDatePicker, setShowTimePicker, setTitle, setVisibility, loading, setShowMembers, showDatePicker, showTimePicker, title, toggleMember, visibility
} : EventCreateProps) {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.canGoBack() ? router.back() : router.replace('/(tabs)')}
          >
            <ChevronLeft size={24} color="#ffffff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Criar Evento</Text>
        </View>
        <Bell size={24} color="#ffffff" />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Título */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>TÍTULO</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: Aniversário da Maria"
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

        {/* Date/Time Pickers */}
        {showDatePicker && (
          <DateTimePicker
            value={date}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            minimumDate={new Date()}
            onValueChange={(_, selected) => {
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
            onValueChange={(_, selected) => {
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
              style={[styles.visibilityChip, visibility === 'all' && styles.visibilityChipActive]}
              onPress={() => { setVisibility('all'); setShowMembers(false) }}
            >
              <Users size={16} color={visibility === 'all' ? '#fff' : '#374151'} />
              <Text style={[styles.visibilityChipText, visibility === 'all' && styles.visibilityChipTextActive]}>
                Todos
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.visibilityChip, visibility === 'selected' && styles.visibilityChipActive]}
              onPress={() => { setVisibility('selected'); setShowMembers(true) }}
            >
              <ChevronDown size={16} color={visibility === 'selected' ? '#fff' : '#374151'} />
              <Text style={[styles.visibilityChipText, visibility === 'selected' && styles.visibilityChipTextActive]}>
                Selecionar
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Seleção de membros */}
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
                      style={[styles.memberChip, isSelected && styles.memberChipActive]}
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

        {/* Cor do evento */}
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
            placeholder="Adiciona mais detalhes sobre o evento..."
            placeholderTextColor="#94A3B8"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        {/* Lembrete */}
        <View style={styles.reminderCard}>
          <View style={styles.reminderIcon}>
            <PartyPopper size={22} color="#8f4e00" />
          </View>
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={styles.reminderTitle}>Lembrete Inteligente</Text>
            <Text style={styles.reminderSubtitle}>
              {visibility === 'all'
                ? 'Todos os membros serão notificados 1 hora antes.'
                : `${selectedMembers.length} membro(s) serão notificados 1 hora antes.`
              }
            </Text>
          </View>
        </View>

        {/* Botão */}
        <TouchableOpacity
          style={[styles.createButton, loading && { opacity: 0.7 }]}
          onPress={onCreate}
          disabled={loading}
          activeOpacity={0.85}
        >
          {loading
            ? <ActivityIndicator color="#fff" />
            : <>
                <Plus size={22} color="#fff" />
                <Text style={styles.createButtonText}>Criar Evento</Text>
              </>
          }
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container:   { flex: 1, backgroundColor: '#F0F4F8' },
  header:      { backgroundColor: '#005da7', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, paddingTop: 20 },
  headerLeft:  { flexDirection: 'row', alignItems: 'center', gap: 12 },
  backButton:  { padding: 4 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#fff' },
  scroll:      { padding: 20, gap: 16, paddingBottom: 48 },

  // Inputs
  inputGroup:    { gap: 8 },
  label:         { fontSize: 11, fontWeight: '700', color: '#94A3B8', letterSpacing: 1 },
  input:         { backgroundColor: '#fff', borderRadius: 14, paddingHorizontal: 16, height: 54, fontSize: 15, color: '#111827', borderWidth: 1, borderColor: '#F1F5F9' },
  textArea:      { height: 100, paddingTop: 14 },
  inputWithIcon: { backgroundColor: '#fff', borderRadius: 14, paddingHorizontal: 16, height: 54, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderWidth: 1, borderColor: '#F1F5F9' },
  inputText:     { fontSize: 15, color: '#111827' },
  row:           { flexDirection: 'row', gap: 12 },

  // Visibilidade
  visibilityRow:             { flexDirection: 'row', gap: 10 },
  visibilityChip:            { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, height: 46, borderRadius: 12, borderWidth: 1.5, borderColor: '#E5E7EB', backgroundColor: '#fff' },
  visibilityChipActive:      { backgroundColor: '#005da7', borderColor: '#005da7' },
  visibilityChipText:        { fontSize: 14, fontWeight: '600', color: '#374151' },
  visibilityChipTextActive:  { color: '#fff' },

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

  // Lembrete
  reminderCard:     { backgroundColor: '#FEF3C7', borderRadius: 16, padding: 16, flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  reminderIcon:     { width: 40, height: 40, borderRadius: 10, backgroundColor: '#FDE68A', alignItems: 'center', justifyContent: 'center' },
  reminderTitle:    { fontSize: 14, fontWeight: '700', color: '#92400E' },
  reminderSubtitle: { fontSize: 12, color: '#B45309', lineHeight: 18 },

  // Botão
  createButton:     { backgroundColor: '#005da7', height: 58, borderRadius: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, shadowColor: '#005da7', shadowOpacity: 0.35, shadowRadius: 10, shadowOffset: { width: 0, height: 5 }, elevation: 6 },
  createButtonText: { color: '#fff', fontSize: 17, fontWeight: '700' },
})