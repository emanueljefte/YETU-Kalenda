import { Priority, Status } from "../constants/category"
import { Member } from "./member.type"

export type Task = {
  id: string
  title: string
  description: string | null
  status: 'pending' | 'in_progress' | 'done'
  priority: 'low' | 'medium' | 'high'
  due_at: string | null
  assigned_to: string | null
  created_by: string
  family_id: string
  created_at: string
  category: string
}

export type TaskCreateProps = {
  title: string
  setTitle: (v: string) => void
  description: string
  setDescription: (v: string) => void
  priority: Priority
  setPriority: (p: Priority) => void
  category: string
  setCategory: (c: string) => void
  setShowDatePicker: (v: boolean) => void
  showDatePicker: boolean
  dueAt: Date | null
  setDueAt: (v: Date | null) => void
  urgent: boolean
  setUrgent: (v: boolean) => void
  assignedTo: string | null
  setAssignedTo: (v: string | null) => void
  members: Member[]
  loading: boolean
  onSave: () => void
}

export type TaskDetail = {
  id: string
  title: string
  description: string | null
  status: 'pending' | 'in_progress' | 'done'
  priority: 'low' | 'medium' | 'high'
  due_at: string | null
  assigned_to: string | null
  created_by: string
  family_id: string
  created_at: string
  creator: {
    name: string
    avatar_url: string | null
  }
  assignee: {
    name: string
    avatar_url: string | null
  } | null
}

export type TaskDetailsProps = {
  id: string
  isOverdue: boolean
  updating: boolean
  deleting: boolean
  onStatusChange: () => Promise<void>
  onDelete: () => void
  priorityColor: string
  isOwner: boolean
  task: TaskDetail
  canEdit: boolean
  statusColor: string
  isAssignee: boolean
}

export type TaskEditProps = {
  showDatePicker: boolean
  setShowDatePicker: (v: boolean) => void
  onSave: () => Promise<void>
  description: string
  setDescription: (v: string) => void
  title: string
  setTitle: (v: string) => void
  setStatus: (v: Status) => void
  priority: Priority
  setPriority: (v: Priority) => void
  urgent: boolean
  setUrgent: (v: boolean) => void
  category: string
  setCategory: (v: string) => void
  dueAt: Date | null
  setDueAt: (v: Date | null) => void
  assignedTo: string | null
  setAssignedTo: (v: string | null) => void
  members: Member[]
  saving: boolean
}