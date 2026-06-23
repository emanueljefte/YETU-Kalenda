import { NotificationRequest } from "expo-notifications"
import { Visibility } from "./event.type"
import { Member } from "./member.type"

export type RenderItemNotificationProps = {
  item: any
  date: string
  onCancel: (v: string) => void
}

export type NotificationProps = {
  scheduledRequests: NotificationRequest[]
  clearAll: () => Promise<void>
  renderItem: ({ item }: {
    item: any;
  }) => React.JSX.Element
  loadNotifications: () => Promise<void>
  setModalVisible: (v: boolean) => void
  modalVisible: boolean
}

export type NotificationCreateProps = {
    id: string
    title: string
    setTitle: (v: string) => void
    color: string
    setColor: (v: string) => void
    body: string
    setBody: (v: string) => void
    showTimePicker: boolean
    showDatePicker: boolean
    date: Date
    setDate: (v: Date) => void
    setShowDatePicker: (v: boolean) => void
    setShowTimePicker: (v: boolean) => void
    visibility: Visibility
    setVisibility: (v: Visibility) => void
    members: Member[]
    selectedMembers: string[]
    toggleMember: (userId: string) => void
    onCreate: () => void
    loading: boolean
}