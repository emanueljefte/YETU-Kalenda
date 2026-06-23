import {
  AlertTriangle,
  Bell,
  Calendar,
  ChevronLeft
} from 'lucide-react-native';
import {
  ActivityIndicator,
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text, TextInput, TouchableOpacity,
  View
} from 'react-native';

import { CATEGORIES, PRIORITIES, STATUSES } from '@/src/constants/category';
import { TaskEditProps } from '@/src/types/task.type';
import { formatDueDate } from '@/src/util/formatations';
import DateTimePicker from '@react-native-community/datetimepicker';
import { router } from 'expo-router';

export default function TaskEditPage({assignedTo, category, description, dueAt, members, onSave, priority, saving, setAssignedTo, setCategory, setDescription, setDueAt, setPriority, setShowDatePicker, setStatus, setTitle, setUrgent, showDatePicker, title, urgent} : TaskEditProps) {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.canGoBack() ? router.back() : router.replace('/(tabs)/tasks')}
          >
            <ChevronLeft size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Editar Tarefa</Text>
        </View>
        <Bell size={22} color="#fff" />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Título */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>O QUE PRECISA SER FEITO?</Text>
          <TextInput
            style={styles.input}
            placeholder="Título da tarefa"
            placeholderTextColor="#94A3B8"
            value={title}
            onChangeText={setTitle}
          />
        </View>

        {/* Descrição */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>DESCRIÇÃO (OPCIONAL)</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Adiciona mais detalhes..."
            placeholderTextColor="#94A3B8"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={3}
            textAlignVertical="top"
          />
        </View>

        {/* Status */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>ESTADO</Text>
          <View style={styles.statusRow}>
            {STATUSES.map(s => (
              <TouchableOpacity
                key={s.key}
                style={[
                  styles.statusChip,
                  status === s.key && { backgroundColor: s.color, borderColor: s.color }
                ]}
                onPress={() => setStatus(s.key)}
                activeOpacity={0.8}
              >
                <View style={[
                  styles.statusDot,
                  { backgroundColor: status === s.key ? '#fff' : s.color }
                ]} />
                <Text style={[
                  styles.statusChipText,
                  status === s.key && { color: '#fff' }
                ]}>
                  {s.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Prioridade */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>PRIORIDADE</Text>
          <View style={styles.priorityRow}>
            {PRIORITIES.map(p => (
              <TouchableOpacity
                key={p.key}
                style={[
                  styles.priorityChip,
                  priority === p.key && { backgroundColor: p.color, borderColor: p.color }
                ]}
                onPress={() => { setPriority(p.key); if (p.key === 'high') setUrgent(true) }}
                activeOpacity={0.8}
              >
                <View style={[
                  styles.priorityDot,
                  { backgroundColor: priority === p.key ? '#fff' : p.color }
                ]} />
                <Text style={[
                  styles.priorityText,
                  priority === p.key && { color: '#fff' }
                ]}>
                  {p.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Categoria */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>CATEGORIA</Text>
          <View style={styles.categoryGrid}>
            {CATEGORIES.map(({ id: cId, label, Icon, color, bg }) => {
              const isActive = category === cId
              return (
                <TouchableOpacity
                  key={cId}
                  style={[styles.categoryCard, isActive && { borderColor: color, backgroundColor: bg }]}
                  onPress={() => setCategory(cId)}
                  activeOpacity={0.8}
                >
                  <Icon size={22} color={isActive ? color : '#94A3B8'} />
                  <Text style={[styles.categoryLabel, isActive && { color, fontWeight: '700' }]}>
                    {label}
                  </Text>
                </TouchableOpacity>
              )
            })}
          </View>
        </View>

        {/* Prazo */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>PRAZO</Text>
          <TouchableOpacity
            style={styles.dateButton}
            onPress={() => setShowDatePicker(true)}
            activeOpacity={0.8}
          >
            <Calendar size={18} color="#005da7" />
            <Text style={[styles.dateText, !dueAt && { color: '#94A3B8' }]}>
              {dueAt ? formatDueDate(dueAt.toISOString()) : 'Sem prazo definido'}
            </Text>
            {dueAt && (
              <TouchableOpacity onPress={() => setDueAt(null)} style={styles.clearDate}>
                <Text style={styles.clearDateText}>✕</Text>
              </TouchableOpacity>
            )}
          </TouchableOpacity>

          {showDatePicker && (
            <DateTimePicker
              value={dueAt ?? new Date()}
              mode="date"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              minimumDate={new Date()}
              onChange={(_, selected) => {
                setShowDatePicker(false)
                if (selected) setDueAt(selected)
              }}
            />
          )}
        </View>

        {/* Urgente */}
        <View style={[styles.inputGroup, styles.urgentRow]}>
          <View style={styles.urgentLeft}>
            <AlertTriangle size={20} color={urgent ? '#EF4444' : '#94A3B8'} />
            <View>
              <Text style={[styles.urgentLabel, urgent && { color: '#EF4444' }]}>
                TAREFA URGENTE
              </Text>
              <Text style={styles.urgentSub}>Destaque visual para todos os membros.</Text>
            </View>
          </View>
          <Switch
            value={urgent}
            onValueChange={(val) => {
              setUrgent(val)
              if (val) setPriority('high')
            }}
            trackColor={{ false: '#E5E7EB', true: '#FEE2E2' }}
            thumbColor={urgent ? '#EF4444' : '#fff'}
          />
        </View>

        {/* Atribuído a */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>ATRIBUÍDO A</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.memberRow}
          >
            {/* Ninguém */}
            <TouchableOpacity
              style={[styles.memberChip, !assignedTo && styles.memberChipActive]}
              onPress={() => setAssignedTo(null)}
              activeOpacity={0.8}
            >
              <View style={[styles.memberAvatar, styles.noneAvatar]}>
                <Text style={styles.noneAvatarText}>—</Text>
              </View>
              <Text style={[styles.memberChipName, !assignedTo && { color: '#005da7', fontWeight: '700' }]}>
                Ninguém
              </Text>
            </TouchableOpacity>

            {/* Membros */}
            {members.map(member => {
              const isActive = assignedTo === member.user_id
              return (
                <TouchableOpacity
                  key={member.id}
                  style={[styles.memberChip, isActive && styles.memberChipActive]}
                  onPress={() => setAssignedTo(member.user_id)}
                  activeOpacity={0.8}
                >
                  {member.avatar_url
                    ? <Image source={{ uri: member.avatar_url }} style={styles.memberAvatar} />
                    : (
                      <View style={[styles.memberAvatar, styles.memberAvatarFallback]}>
                        <Text style={styles.memberAvatarFallbackText}>
                          {member.name.charAt(0).toUpperCase()}
                        </Text>
                      </View>
                    )
                  }
                  <Text style={[styles.memberChipName, isActive && { color: '#005da7', fontWeight: '700' }]}>
                    {member.name.split(' ')[0]}
                  </Text>
                  {isActive && <View style={styles.memberActiveIndicator} />}
                </TouchableOpacity>
              )
            })}
          </ScrollView>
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
  header:      { backgroundColor: '#005da7', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, paddingTop: 30 },
  headerLeft:  { flexDirection: 'row', alignItems: 'center', gap: 12 },
  backButton:  { padding: 4 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#fff' },
  scroll:      { padding: 20, gap: 20, paddingBottom: 48 },

  // Inputs
  inputGroup: { gap: 8 },
  label:      { fontSize: 11, fontWeight: '700', color: '#94A3B8', letterSpacing: 1 },
  input:      { backgroundColor: '#fff', borderRadius: 14, paddingHorizontal: 16, height: 54, fontSize: 15, color: '#111827', borderWidth: 1, borderColor: '#F1F5F9' },
  textArea:   { height: 90, paddingTop: 14 },

  // Status
  statusRow:      { flexDirection: 'row', gap: 8 },
  statusChip:     { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, height: 42, borderRadius: 12, borderWidth: 1.5, borderColor: '#E5E7EB', backgroundColor: '#fff' },
  statusDot:      { width: 8, height: 8, borderRadius: 4 },
  statusChipText: { fontSize: 12, fontWeight: '600', color: '#374151' },

  // Prioridade
  priorityRow:  { flexDirection: 'row', gap: 10 },
  priorityChip: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, height: 44, borderRadius: 12, borderWidth: 1.5, borderColor: '#E5E7EB', backgroundColor: '#fff' },
  priorityDot:  { width: 8, height: 8, borderRadius: 4 },
  priorityText: { fontSize: 13, fontWeight: '600', color: '#374151' },

  // Categoria
  categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  categoryCard: { width: '30%', alignItems: 'center', gap: 6, paddingVertical: 14, borderRadius: 14, borderWidth: 1.5, borderColor: '#E5E7EB', backgroundColor: '#fff' },
  categoryLabel:{ fontSize: 12, color: '#6B7280' },

  // Data
  dateButton:    { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: '#fff', borderRadius: 14, paddingHorizontal: 16, height: 54, borderWidth: 1, borderColor: '#F1F5F9' },
  dateText:      { flex: 1, fontSize: 15, color: '#111827' },
  clearDate:     { padding: 4 },
  clearDateText: { fontSize: 14, color: '#94A3B8', fontWeight: '700' },

  // Urgente
  urgentRow:  { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#fff', borderRadius: 14, padding: 16, borderWidth: 1, borderColor: '#F1F5F9' },
  urgentLeft: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 },
  urgentLabel:{ fontSize: 11, fontWeight: '700', color: '#94A3B8', letterSpacing: 1 },
  urgentSub:  { fontSize: 12, color: '#6B7280', marginTop: 2 },

  // Membros
  memberRow:               { gap: 10, paddingVertical: 4 },
  memberChip:              { alignItems: 'center', gap: 6, padding: 10, borderRadius: 14, borderWidth: 1.5, borderColor: '#E5E7EB', backgroundColor: '#fff', minWidth: 70, position: 'relative' },
  memberChipActive:        { borderColor: '#005da7', backgroundColor: '#EFF6FF' },
  memberAvatar:            { width: 44, height: 44, borderRadius: 22 },
  memberAvatarFallback:    { backgroundColor: '#BFDBFE', alignItems: 'center', justifyContent: 'center' },
  memberAvatarFallbackText:{ fontSize: 18, fontWeight: '700', color: '#005da7' },
  noneAvatar:              { backgroundColor: '#F1F5F9', alignItems: 'center', justifyContent: 'center' },
  noneAvatarText:          { fontSize: 18, color: '#94A3B8', fontWeight: '700' },
  memberChipName:          { fontSize: 11, color: '#6B7280' },
  memberActiveIndicator:   { position: 'absolute', top: 6, right: 6, width: 8, height: 8, borderRadius: 4, backgroundColor: '#005da7' },

  // Botão
  saveButton:     { backgroundColor: '#005da7', height: 58, borderRadius: 16, alignItems: 'center', justifyContent: 'center', shadowColor: '#005da7', shadowOpacity: 0.35, shadowRadius: 10, shadowOffset: { width: 0, height: 5 }, elevation: 6 },
  saveButtonText: { color: '#fff', fontSize: 17, fontWeight: '700' },
})