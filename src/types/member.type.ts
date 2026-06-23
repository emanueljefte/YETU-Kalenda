
// export interface Member {
//   id: string;
//   name: string;
//   avatar_url: string | null;
//   role: 'admin' | 'member';
//   statusColor?: string;
//   createdAt?: string;
// }

import { RefObject } from "react"
import { FlatList, TextInput } from "react-native"

export type Member = {
  id: string
  user_id: string
  name: string
  email: string
  avatar_url: string | null
  member_role: string | null
  custom_role: string | null
  role: 'admin' | 'member'
  is_online: boolean
}

export type MembersProps = {
  loading: boolean;
  onOpenGroupChat: () => void;
  onOpenChat: (memberId: string, memberName: string) => void;
  members: Member[];
  id: string;
  label: (v: Member) => string;
}

export type FamilyMember = {
  custom_role: string | null
  family_id: string
  id: string
  joined_at: string | null
  role: "admin" | "member"
  user_id: string

}

export type AddMemberProps = {
  email: string
  role: 'admin' | 'member'
  pendingList: any[]
  loading: boolean
  setRole: (v: 'admin' | 'member') => void
  setEmail: (v: string) => void
  onSendInvite: () => void
  copyToClipboard: () => void
  onCancel: (v: string) => void
}

export type Message = {
  id: string
  content: string
  sender_id: string
  receiver_id: string | null
  family_id: string
  created_at: string 
  profiles: {
    name: string
    avatar_url: string | null
  } | null
}

export type RenderItemChatProps = {
    showDate: boolean
    msg: Message
    isOwn: boolean
    isGrouped: boolean
    isLastInGroup: boolean
    type: "group" | "direct"
}

export type ChatProps = {
  type:     'direct' | 'group'
  name:     string
  messages: Message[]
  flatListRef: RefObject<FlatList<any> | null>
  inputRef: RefObject<TextInput | null>
  text: string
  sending: boolean
  scrollToBottom: (animated?: boolean) => void
  renderItem: ({ item, index }: {
    item: Message;
    index: number;
  }) => React.JSX.Element
  setText: (v: string) => void
  onSend: () => Promise<void>
}

export type MemberProfiles = {
  id: string
  user_id: string
  role: 'admin' | 'member'
  joined_at: string
  profiles: {
    name: string
    email: string
    avatar_url: string | null
    member_role: string | null
    custom_role: string | null
  }
}