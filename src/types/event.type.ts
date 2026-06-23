import { Member } from "./member.type"


export type Visibility = 'all' | 'selected'

export type Event = {
  id: string
  title: string
  description: string | null
  start_at: string
  end_at: string
  category: 'restaurant' | 'medical' | 'park' | 'celebration' | string;
  members: string[]; // IDs
  color: string
  visibility: 'all' | 'selected'
}

export type EventDetail = {
  id: string
  title: string
  description: string | null
  start_at: string
  end_at: string | null
  visibility: 'all' | 'selected'
  color: string
  created_by: string
  family_id: string
  recurrence: string
  created_at: string
  profiles: {
    name: string
    avatar_url: string | null
  }
}

export type EventMember = {
  user_id: string
  profiles: {
    name: string
    avatar_url: string | null
  }
}

export type EventCreateProps = {
    id: string
    title: string
    showDatePicker: boolean
    showTimePicker: boolean
    date: Date
    visibility: Visibility
    members: Member[]
    color: string
    selectedMembers: string[]
    description: string 
    loading: boolean
    setShowMembers: (v: boolean) => void 
    onCreate: () => void
    setTitle: (v: string) => void
    setDescription: (v: string) => void
    setColor: (v: string) => void
    toggleMember: (v: string) => void
    setVisibility: (v: Visibility) => void
    setDate: (v: Date) => void
    setShowTimePicker: (v: boolean) => void
    setShowDatePicker: (v: boolean) => void
}

export type EventEditProps = {
    id: string
    title: string
    showDatePicker: boolean
    showTimePicker: boolean
    date: Date
    visibility: Visibility
    members: Member[]
    color: string
    selectedMembers: string[]
    saving: boolean
    description: string
    onSave: () => void
    setTitle: (v: string) => void
    setDescription: (v: string) => void
    setColor: (v: string) => void
    toggleMember: (v: string) => void
    setVisibility: (v: Visibility) => void
    setDate: (v: Date) => void
    setShowTimePicker: (v: boolean) => void
    setShowDatePicker: (v: boolean) => void
}