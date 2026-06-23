// app/(tabs)/tasks.tsx
import { FilterMode } from '@/app/(tabs)/tasks'
import FamilySelector from '@/src/components/features/member/family-selector'
import { CATEGORY_CONFIG } from '@/src/constants/category'
import { useTheme } from '@/src/providers/ThemeContext'
import { Member } from '@/src/types/member.type'
import { Task } from '@/src/types/task.type'
import { router } from 'expo-router'
import {
  CheckSquare,
  Filter,
  Plus,
  Sparkles,
  Trash2,
  Users,
  X
} from 'lucide-react-native'
import {
  ActivityIndicator,
  Image, Modal,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text, TouchableOpacity,
  View
} from 'react-native'

type TaskProps = {
    loading: boolean;
    filterMode: FilterMode;
    categoryFilter: string | null;
    memberFilter: string | null;
    showMemberSelector: boolean;
    tasksByCategory: Record<string, Task[]>;
    members: Member[];
    weeklyProgress: {
        done: number;
        total: number;
        percent: number;
    };
    taskToDelete: string | null;
    setTaskToDelete: (v: string | null) => void;
    onDelete: (id: string) => Promise<void>;
    getMember: (userId: string) => Member | undefined;
    setShowMemberSelector: (sel: boolean) => void;
    setMemberFilter: (value: string | null) => void;
    setCategoryFilter: (cat: string | null) => void;
    setFilterMode: (filter: FilterMode) => void;
    TaskItem: ({ task }: {
        task: Task;
    }) => React.JSX.Element
}

export default function TasksPage({loading, filterMode, categoryFilter, memberFilter, showMemberSelector, tasksByCategory, members, weeklyProgress, taskToDelete, onDelete, setTaskToDelete, getMember, setMemberFilter, setShowMemberSelector, setCategoryFilter, setFilterMode, TaskItem} : TaskProps) {
  const {theme} = useTheme()
  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F0F4F8' }}>
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={[styles.header, {backgroundColor: theme.primary}]}>
        <View style={styles.headerLeft}>
          <CheckSquare size={22} color="#fff" />
          <Text style={styles.headerTitle}>Tarefas</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        
      <FamilySelector />

        {/* Filtros de status */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          {([
            { key: 'all',     label: 'TODAS'      },
            { key: 'pending', label: 'PENDENTES'  },
            { key: 'done',    label: 'CONCLUÍDAS' },
            { key: 'by_date', label: 'VENCIMENTO' },
          ] as { key: FilterMode; label: string }[]).map(f => (
            <TouchableOpacity
              key={f.key}
              style={[styles.filterChip, filterMode === f.key && {backgroundColor: theme.primary, borderColor: theme.primaryAlpha}]}
              onPress={() => setFilterMode(f.key)}
            >
              <Text style={[styles.filterChipText, filterMode === f.key && styles.filterChipTextActive]}>
                {f.label}
              </Text>
            </TouchableOpacity>
          ))}

            {/* Divisor */}
  <View style={styles.filterDivider} />

  {/* Filtros de categoria */}
  {Object.entries(CATEGORY_CONFIG).map(([key, { label, Icon, color, bg }]) => {
    const isActive = categoryFilter === key
    return (
      <TouchableOpacity
        key={key}
        style={[
          styles.categoryFilterChip,
          isActive && { backgroundColor: bg, borderColor: color }
        ]}
        onPress={() => setCategoryFilter(isActive ? null : key)}
        activeOpacity={0.8}
      >
        <Icon size={13} color={isActive ? color : '#6B7280'} />
        <Text style={[styles.filterChipText, isActive && { color }]}>
          {label.toUpperCase()}
        </Text>
      </TouchableOpacity>
    )
  })}

          {/* Filtro por membro */}
          <TouchableOpacity
            style={[styles.memberFilterChip, {borderColor: theme.primary, backgroundColor: theme.primaryAlpha}, memberFilter && {backgroundColor: theme.primary}]}
            onPress={() => setShowMemberSelector(true)}
          >
            <Filter size={14} color={memberFilter ? '#fff' : '#005da7'} />
            <Text style={[styles.filterChipText, memberFilter && styles.filterChipTextActive]}>
              {memberFilter ? getMember(memberFilter)?.name.split(' ')[0] : 'MEMBRO'}
            </Text>
            {memberFilter && (
              <TouchableOpacity onPress={() => setMemberFilter(null)}>
                <X size={13} color="#fff" />
              </TouchableOpacity>
            )}
          </TouchableOpacity>
        </ScrollView>

        {filterMode !== 'by_date' && (
  Object.keys(tasksByCategory).length === 0
    ? (
      <View style={styles.emptyState}>
        <Sparkles size={48} color="#CBD5E1" />
        <Text style={styles.emptyText}>Nenhuma tarefa encontrada</Text>
        <TouchableOpacity
          style={[styles.emptyButton, {borderColor: theme.primary}]}
          onPress={() => router.push('/task/create-task')}
        >
          <Plus size={16} color={theme.primary} />
          <Text style={[styles.emptyButtonText, {color: theme.primary}]}>Criar tarefa</Text>
        </TouchableOpacity>
      </View>
    )
    : Object.entries(tasksByCategory).map(([cat, catTasks]) => {
        const config = CATEGORY_CONFIG[cat] ?? CATEGORY_CONFIG['geral']
        const { label, Icon, color, bg } = config
        const done  = catTasks.filter(t => t.status === 'done').length
        const total = catTasks.length

        return (
          <View key={cat} style={styles.group}>
            {/* Header do grupo */}
            <View style={styles.groupHeader}>
              <View style={[styles.groupIcon, { backgroundColor: bg }]}>
                <Icon size={14} color={color} />
              </View>
              <Text style={[styles.groupTitle, { color }]}>{label.toUpperCase()}</Text>
              <View style={styles.groupBadge}>
                <Text style={styles.groupBadgeText}>{done}/{total}</Text>
              </View>
            </View>

            {catTasks.map(task => (
              <TaskItem key={task.id} task={task} />
            ))}
          </View>
        )
      })
)}

        {/* Progresso semanal */}
        <View style={[styles.progressCard, {backgroundColor: theme.primary}]}>
          <View style={styles.progressHeader}>
            <View>
              <Text style={styles.progressTitle}>Progresso Semanal</Text>
              <Text style={styles.progressSub}>
                {weeklyProgress.done} de {weeklyProgress.total} tarefas concluídas
              </Text>
            </View>
            <Text style={styles.progressPercent}>{weeklyProgress.percent}%</Text>
          </View>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBar, { width: `${weeklyProgress.percent}%` }]} />
          </View>
          <View style={styles.progressBgIcon}>
            <Users size={100} color="rgba(255,255,255,0.08)" />
          </View>
        </View>

      </ScrollView>

      {/* FAB */}
      <TouchableOpacity
        style={[styles.fab, {backgroundColor: theme.primary}]}
        onPress={() => router.push('/task/create-task')}
        activeOpacity={0.85}
      >
        <Plus size={28} color="#fff" strokeWidth={2.5} />
      </TouchableOpacity>

      {/* Modal — Filtro por membro */}
      <Modal visible={showMemberSelector} transparent animationType="fade">
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={() => setShowMemberSelector(false)}
        >
          <View style={styles.memberModal}>
            <Text style={styles.modalTitle}>Filtrar por Membro</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12, padding: 4 }}>
              {members.map(member => (
                <TouchableOpacity
                  key={member.id}
                  style={[styles.memberOption, memberFilter === member.user_id && styles.memberOptionActive]}
                  onPress={() => { setMemberFilter(member.user_id); setShowMemberSelector(false) }}
                >
                  {member.avatar_url
                    ? <Image source={{ uri: member.avatar_url }} style={styles.memberOptionAvatar} />
                    : (
                      <View style={[styles.memberOptionAvatar, styles.miniAvatarFallback]}>
                        <Text style={styles.miniAvatarText}>{member.name.charAt(0)}</Text>
                      </View>
                    )
                  }
                  <Text style={[styles.memberOptionName, memberFilter === member.user_id && { color: '#005da7', fontWeight: '700' }]}>
                    {member.name.split(' ')[0]}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Modal — Confirmar delete */}
      <Modal visible={taskToDelete !== null} transparent animationType="slide">
        <View style={styles.overlay}>
          <View style={styles.deleteModal}>
            <View style={styles.deleteIconBox}>
              <Trash2 size={28} color="#EF4444" />
            </View>
            <Text style={styles.deleteTitle}>Excluir tarefa?</Text>
            <Text style={styles.deleteSub}>Esta ação não pode ser desfeita.</Text>
            <View style={styles.deleteActions}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setTaskToDelete(null)}
              >
                <Text style={styles.cancelButtonText}>Manter</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.confirmButton}
                onPress={() => taskToDelete && onDelete(taskToDelete)}
              >
                <Text style={styles.confirmButtonText}>Excluir</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container:   { flex: 1, backgroundColor: '#F0F4F8' },
  header:      { backgroundColor: '#005da7', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, paddingTop: 30 },
  headerLeft:  { flexDirection: 'row', alignItems: 'center', gap: 10 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#fff' },
  scroll:      { padding: 16, gap: 14, paddingBottom: 100 },

  // Filtros
  filterRow:           { gap: 8, paddingBottom: 4 },
  filterChip:          { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1.5, borderColor: '#E5E7EB', backgroundColor: '#fff' },
  filterChipActive:    { backgroundColor: '#005da7', borderColor: '#005da7' },
  filterChipText:      { fontSize: 11, fontWeight: '700', color: '#6B7280', letterSpacing: 0.5 },
  filterChipTextActive:{ color: '#fff' },
  memberFilterChip:    { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1.5, borderColor: '#005da7', backgroundColor: '#EFF6FF' },
  memberFilterChipActive: { backgroundColor: '#005da7' },

  // Grupo
  group:       { gap: 8 },
  groupHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 4 },
  groupTitle:  { fontSize: 13, fontWeight: '700', color: '#374151', flex: 1 },
  groupBadge:  { backgroundColor: '#E5E7EB', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 },
  groupBadgeText: { fontSize: 11, fontWeight: '700', color: '#6B7280' },


  // Progresso
  progressCard:   { backgroundColor: '#005da7', borderRadius: 20, padding: 20, gap: 12, overflow: 'hidden' },
  progressHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  progressTitle:  { fontSize: 15, fontWeight: '700', color: '#fff' },
  progressSub:    { fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 2 },
  progressPercent:{ fontSize: 28, fontWeight: '800', color: '#fff' },
  progressBarBg:  { height: 8, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 4 },
  progressBar:    { height: 8, backgroundColor: '#fff', borderRadius: 4 },
  progressBgIcon: { position: 'absolute', right: -10, bottom: -20 },

  // Empty
  emptyState:      { alignItems: 'center', paddingVertical: 48, gap: 12 },
  emptyText:       { fontSize: 15, color: '#94A3B8' },
  emptyButton:     { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 10, borderWidth: 1.5, borderColor: '#005da7' },
  emptyButtonText: { fontSize: 13, fontWeight: '600', color: '#005da7' },

  // FAB
  fab: { position: 'absolute', bottom: 24, right: 24, width: 56, height: 56, borderRadius: 28, backgroundColor: '#005da7', alignItems: 'center', justifyContent: 'center', shadowColor: '#005da7', shadowOpacity: 0.4, shadowRadius: 12, shadowOffset: { width: 0, height: 6 }, elevation: 8 },

  // Modals
  overlay:      { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  memberModal:  { backgroundColor: '#fff', borderRadius: 20, padding: 20, margin: 16, gap: 16 },
  modalTitle:   { fontSize: 16, fontWeight: '700', color: '#111827' },
  memberOption: { alignItems: 'center', gap: 6, padding: 8, borderRadius: 12, borderWidth: 1.5, borderColor: '#E5E7EB', minWidth: 64 },
  memberOptionActive: { borderColor: '#005da7', backgroundColor: '#EFF6FF' },
  memberOptionAvatar: { width: 44, height: 44, borderRadius: 22 },
  memberOptionName:   { fontSize: 11, color: '#6B7280' },
  deleteModal:   { backgroundColor: '#fff', borderRadius: 20, padding: 24, margin: 16, alignItems: 'center', gap: 8 },
  deleteIconBox: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#FEE2E2', alignItems: 'center', justifyContent: 'center', marginBottom: 4 },
  deleteTitle:   { fontSize: 18, fontWeight: '700', color: '#111827' },
  deleteSub:     { fontSize: 14, color: '#6B7280', marginBottom: 8 },
  deleteActions: { flexDirection: 'row', gap: 12, width: '100%' },
  cancelButton:  { flex: 1, height: 48, borderRadius: 12, borderWidth: 1.5, borderColor: '#E5E7EB', alignItems: 'center', justifyContent: 'center' },
  cancelButtonText:  { fontSize: 15, fontWeight: '600', color: '#374151' },
  confirmButton: { flex: 1, height: 48, borderRadius: 12, backgroundColor: '#EF4444', alignItems: 'center', justifyContent: 'center' },
  confirmButtonText: { fontSize: 15, fontWeight: '600', color: '#fff' },
  filterDivider:       { width: 1, height: 24, backgroundColor: '#E5E7EB', marginHorizontal: 4, alignSelf: 'center' },
categoryFilterChip:  { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20, borderWidth: 1.5, borderColor: '#E5E7EB', backgroundColor: '#fff' },
groupIcon:           { width: 24, height: 24, borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
 miniAvatarFallback: { backgroundColor: '#BFDBFE', alignItems: 'center', justifyContent: 'center' },
  miniAvatarText: { fontSize: 8, fontWeight: '700', color: '#005da7' }
})