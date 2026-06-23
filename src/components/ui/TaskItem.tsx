import { PRIORITY_COLOR, PRIORITY_LABEL } from '@/src/constants/category';
import { TaskItemProps } from '@/src/types/tabs.type';
import { formatDueDate } from '@/src/util/formatations';
import { router } from 'expo-router';
import { AlertTriangle, Check, Edit3, Trash2 } from 'lucide-react-native';
import { ActivityIndicator, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function TaskItemView({overdue, isDone, isToggling, assignedMember, onToggle, setTaskToDelete, task, canEdit} : TaskItemProps) {
  return (
        <View style={[styles.taskItem, overdue && styles.taskItemOverdue]}>
          {/* Checkbox */}
          <TouchableOpacity
            style={[styles.checkbox, isDone && styles.checkboxDone]}
            onPress={() => onToggle(task)}
            disabled={isToggling}
          >
            {isToggling
              ? <ActivityIndicator size="small" color="#fff" />
              : isDone && <Check size={13} color="#fff" strokeWidth={3} />
            }
          </TouchableOpacity>
  
          {/* Conteúdo */}
          <View style={styles.taskContent}>
            <View style={styles.taskTitleRow}>
              {overdue && <AlertTriangle size={13} color="#EF4444" />}
              <Text style={[styles.taskTitle, isDone && styles.taskTitleDone]} numberOfLines={1}>
                {task.title}
              </Text>
            </View>
  
            <View style={styles.taskMeta}>
              {/* Prioridade */}
              <View style={[styles.priorityBadge, { backgroundColor: PRIORITY_COLOR[task.priority] + '20' }]}>
                <View style={[styles.priorityDot, { backgroundColor: PRIORITY_COLOR[task.priority] }]} />
                <Text style={[styles.priorityText, { color: PRIORITY_COLOR[task.priority] }]}>
                  {PRIORITY_LABEL[task.priority]}
                </Text>
              </View>
  
              {/* Prazo */}
              {task.due_at && (
                <View style={[styles.dueBadge, overdue && styles.dueBadgeOverdue]}>
                  <Text style={[styles.dueText, overdue && styles.dueTextOverdue]}>
                    {formatDueDate(task.due_at)}
                  </Text>
                </View>
              )}
  
              {/* Membro atribuído */}
              {assignedMember && (
                <View style={styles.assignedBadge}>
                  {assignedMember.avatar_url
                    ? 
                    <Image source={{ uri: assignedMember.avatar_url }} style={styles.miniAvatar} />
                     
                    : (
                      <View style={[styles.miniAvatar, styles.miniAvatarFallback]}>
                        <Text style={styles.miniAvatarText}>
                          {assignedMember.name.charAt(0).toUpperCase()}
                        </Text>
                      </View>
                    )
                  }
                  <Text style={styles.assignedText}>
                    {assignedMember.name.split(' ')[0]}
                  </Text>
                </View>
              )}
            </View>
          </View>
  
          {/* Edit */}
          {canEdit && 
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => router.push({ pathname: '/task/[id]', params: { id: task.id } })}
            >
              <Edit3 size={17} color="#ffa30e" opacity={0.6} />
            </TouchableOpacity>
          }

          {/* Delete */}
          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() => setTaskToDelete(task.id)}
          >
            <Trash2 size={17} color="#EF4444" opacity={0.6} />
          </TouchableOpacity>
        </View>
      )
}

const styles = StyleSheet.create({
  taskItem:         { backgroundColor: '#fff', borderRadius: 14, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  taskItemOverdue:  { borderWidth: 1.5, borderColor: '#FEE2E2' },
  checkbox:         { width: 24, height: 24, borderRadius: 8, borderWidth: 2, borderColor: '#CBD5E1', alignItems: 'center', justifyContent: 'center' },
  checkboxDone:     { backgroundColor: '#10B981', borderColor: '#10B981' },
  taskContent:      { flex: 1, gap: 6 },
  taskTitleRow:     { flexDirection: 'row', alignItems: 'center', gap: 4 },
  taskTitle:        { fontSize: 14, fontWeight: '600', color: '#111827', flex: 1 },
  taskTitleDone:    { textDecorationLine: 'line-through', color: '#9CA3AF' },
  taskMeta:         { flexDirection: 'row', flexWrap: 'wrap', gap: 6, alignItems: 'center' },
  deleteButton:     { padding: 6 },
    // Badges
  priorityBadge:  { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  priorityDot:    { width: 6, height: 6, borderRadius: 3 },
  priorityText:   { fontSize: 10, fontWeight: '700' },
  dueBadge:       { backgroundColor: '#F1F5F9', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  dueBadgeOverdue:{ backgroundColor: '#FEE2E2' },
  dueText:        { fontSize: 10, fontWeight: '600', color: '#6B7280' },
  dueTextOverdue: { color: '#EF4444' },
  assignedBadge:  { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#EFF6FF', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  assignedText:   { fontSize: 10, fontWeight: '600', color: '#005da7' },
  miniAvatar:     { width: 16, height: 16, borderRadius: 8 },
  miniAvatarFallback: { backgroundColor: '#BFDBFE', alignItems: 'center', justifyContent: 'center' },
  miniAvatarText: { fontSize: 8, fontWeight: '700', color: '#005da7' },


})