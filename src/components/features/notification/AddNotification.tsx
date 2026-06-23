import { useTheme } from '@/src/providers/ThemeContext'
import { COLORS } from '@/src/theme/constants'
import { NotificationCreateProps } from '@/src/types/notification.type'
import { formatDate, formatEventTime } from '@/src/util/formatations'
import DateTimePicker from '@react-native-community/datetimepicker'
import { router } from 'expo-router'
import {
  CalendarIcon,
  Check,
  ChevronDown,
  ChevronLeft,
  Clock,
  Plus,
  Radio,
  Users
} from 'lucide-react-native'
import {
  ActivityIndicator,
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native'

export default function NotificationCreatePage({id, title, setTitle, body, setBody, color, setColor, date, loading, members, onCreate, selectedMembers, setDate, setShowDatePicker, setShowTimePicker, setVisibility, showDatePicker, showTimePicker, toggleMember, visibility} : NotificationCreateProps) {
  const {theme} = useTheme()
  return (
    <SafeAreaView style={styles.container}>
      {/* Header correspondente à sua estrutura padrão */}
      <View style={[styles.header, {backgroundColor: theme.primary}]}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.canGoBack() ? router.back() : router.replace('/(tabs)')}
          >
            <ChevronLeft size={24} color="#ffffff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Novo Alerta Familiar</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        
        {/* Título da Notificação */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>TÍTULO DO ALERTA</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: Tomar Remédio da Vovó, Buscar Carro"
            placeholderTextColor="#94A3B8"
            value={title}
            onChangeText={setTitle}
            maxLength={60}
          />
        </View>

        {/* Mensagem Descritiva */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>MENSAGEM DE AVISO</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Escreva detalhes importantes sobre este aviso aqui..."
            placeholderTextColor="#94A3B8"
            value={body}
            onChangeText={setBody}
            multiline
            numberOfLines={3}
            maxLength={180}
          />
        </View>

        {/* Configuração de Data e Hora de Disparo */}
        <View style={styles.row}>
          <View style={[styles.inputGroup, { flex: 1 }]}>
            <Text style={styles.label}>DATA DE DISPARO</Text>
            <TouchableOpacity
              style={styles.inputWithIcon}
              onPress={() => setShowDatePicker(true)}
            >
              <Text style={styles.inputText}>{formatDate(date?.toISOString())}</Text>
              <CalendarIcon size={18} color={theme.primary} />
            </TouchableOpacity>
          </View>

          <View style={[styles.inputGroup, { flex: 1 }]}>
            <Text style={styles.label}>HORÁRIO</Text>
            <TouchableOpacity
              style={styles.inputWithIcon}
              onPress={() => setShowTimePicker(true)}
            >
              <Text style={styles.inputText}>{formatEventTime(date?.toISOString())}</Text>
              <Clock size={18} color={theme.primary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Instâncias Nativas/Spinned dos Pickers */}
        {showDatePicker && (
          <DateTimePicker
            value={date}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            minimumDate={new Date()}
            onChange={(event, selected) => {
              setShowDatePicker(Platform.OS === 'ios')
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
            onChange={(event, selected) => {
              setShowTimePicker(Platform.OS === 'ios')
              if (selected) setDate(selected)
            }}
          />
        )}

        {/* Seleção de Destinatários do Alerta */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>QUEM DEVE RECEBER?</Text>
          <View style={styles.visibilityRow}>
            <TouchableOpacity
              style={[styles.visibilityChip, visibility === 'all' && styles.visibilityChipActive]}
              onPress={() => setVisibility('all')}
            >
              <Users size={16} color={visibility === 'all' ? '#fff' : '#374151'} />
              <Text style={[styles.visibilityChipText, visibility === 'all' && styles.visibilityChipTextActive]}>
                Toda Família
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.visibilityChip, visibility === 'selected' && {borderColor: theme.primaryAlpha, backgroundColor: theme.primary}]}
              onPress={() => setVisibility('selected')}
            >
              <ChevronDown size={16} color={visibility === 'selected' ? '#fff' : '#374151'} />
              <Text style={[styles.visibilityChipText, visibility === 'selected' &&  {borderColor: theme.primaryAlpha, backgroundColor: theme.primary}]}>
                Escolher Membros
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Grid de Membros Condicional */}
        {visibility === 'selected' && (
          <View style={styles.inputGroup}>
            <Text style={styles.label}>MEMBROS SELECIONADOS</Text>
            <View style={styles.membersGrid}>
              {members
                .filter(m => m.user_id !== id)
                .map(member => {
                  const isSelected = selectedMembers.includes(member.user_id)
                  return (
                    <TouchableOpacity
                      key={member.id}
                      style={[styles.memberChip, isSelected &&  {borderColor: theme.primary, backgroundColor: theme.primaryAlpha}]}
                      onPress={() => toggleMember(member.user_id)}
                      activeOpacity={0.8}
                    >
                      {member.avatar_url ? (
                        <Image source={{ uri: member.avatar_url }} style={styles.memberChipAvatar} />
                      ) : (
                        <View style={[styles.memberChipAvatar, styles.avatarFallback]}>
                          <Text style={styles.avatarFallbackText}>
                            {member.name.charAt(0).toUpperCase()}
                          </Text>
                        </View>
                      )}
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
                })}
            </View>
          </View>
        )}

        {/* Identificador por Cor do Card */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>COR DO CARD</Text>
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

        {/* Card informativo de Ação de Disparo */}
        <View style={styles.reminderCard}>
          <View style={styles.reminderIcon}>
            <Radio size={20} color="#92400E" />
          </View>
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={styles.reminderTitle}>Frequência de Notificação</Text>
            <Text style={styles.reminderSubtitle}>
              {visibility === 'all'
                ? 'Este alerta gerará uma notificação push imediata no horário definido para todos da casa.'
                : `Apenas os ${selectedMembers.length} membro(s) marcado(s) receberão o alerta sonoro em seus telefones.`}
            </Text>
          </View>
        </View>

        {/* Ação Primária de Submissão */}
        <TouchableOpacity
          style={[styles.createButton, {backgroundColor: theme.primary}, loading && { opacity: 0.7 }]}
          onPress={onCreate}
          disabled={loading}
          activeOpacity={0.85}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Plus size={22} color="#fff" />
              <Text style={styles.createButtonText}>Agendar Notificação</Text>
            </>
          )}
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F4F8' },
  header: { backgroundColor: '#005da7', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, paddingTop: Platform.OS === 'ios' ? 12 : 30 },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  backButton: { padding: 4 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#fff' },
  scroll: { padding: 20, gap: 16, paddingBottom: 48 },

  // Inputs estruturais
  inputGroup: { gap: 8 },
  label: { fontSize: 11, fontWeight: '700', color: '#94A3B8', letterSpacing: 1 },
  input: { backgroundColor: '#fff', borderRadius: 14, paddingHorizontal: 16, height: 54, fontSize: 15, color: '#111827', borderWidth: 1, borderColor: '#F1F5F9' },
  textArea: { height: 90, paddingTop: 14, textAlignVertical: 'top' },
  inputWithIcon: { backgroundColor: '#fff', borderRadius: 14, paddingHorizontal: 16, height: 54, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderWidth: 1, borderColor: '#F1F5F9' },
  inputText: { fontSize: 15, color: '#111827' },
  row: { flexDirection: 'row', gap: 12 },

  // Segmentações de Alvos (Filtro de Membros)
  visibilityRow: { flexDirection: 'row', gap: 10 },
  visibilityChip: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, height: 46, borderRadius: 12, borderWidth: 1.5, borderColor: '#E5E7EB', backgroundColor: '#fff' },
  visibilityChipActive: { backgroundColor: '#005da7', borderColor: '#005da7' },
  visibilityChipText: { fontSize: 14, fontWeight: '600', color: '#374151' },
  visibilityChipTextActive: { color: '#fff' },

  // Renderizadores de Chips dos Membros da Família
  membersGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  memberChip: { alignItems: 'center', gap: 4, padding: 8, borderRadius: 12, borderWidth: 1.5, borderColor: '#E5E7EB', backgroundColor: '#fff', position: 'relative', minWidth: 64 },
  memberChipActive: { borderColor: '#005da7', backgroundColor: '#EFF6FF' },
  memberChipAvatar: { width: 40, height: 40, borderRadius: 20 },
  memberChipName: { fontSize: 11, fontWeight: '600', color: '#374151' },
  memberChipNameActive: { color: '#005da7' },
  avatarFallback: { backgroundColor: '#DBEAFE', alignItems: 'center', justifyContent: 'center' },
  avatarFallbackText: { fontSize: 16, fontWeight: '700', color: '#005da7' },
  memberCheck: { position: 'absolute', top: 4, right: 4, backgroundColor: '#005da7', borderRadius: 8, padding: 2 },

  // Seletor de cores
  colorsRow: { flexDirection: 'row', gap: 10 },
  colorDot: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  colorDotActive: { borderWidth: 3, borderColor: '#fff', shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 4, elevation: 4 },

  // Informativo Inferior
  reminderCard: { backgroundColor: '#FEF3C7', borderRadius: 16, padding: 16, flexDirection: 'row', gap: 12, alignItems: 'flex-start', marginTop: 4 },
  reminderIcon: { width: 40, height: 40, borderRadius: 10, backgroundColor: '#FDE68A', alignItems: 'center', justifyContent: 'center' },
  reminderTitle: { fontSize: 14, fontWeight: '700', color: '#92400E' },
  reminderSubtitle: { fontSize: 12, color: '#B45309', lineHeight: 18 },

  // Botão Conclusivo
  createButton: { backgroundColor: '#005da7', height: 58, borderRadius: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, shadowColor: '#005da7', shadowOpacity: 0.35, shadowRadius: 10, shadowOffset: { width: 0, height: 5 }, elevation: 6, marginTop: 8 },
  createButtonText: { color: '#fff', fontSize: 17, fontWeight: '700' },
})