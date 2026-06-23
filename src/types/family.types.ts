import { MemberProfiles } from "./member.type";

export type SetupFamilyProps = {
    name: string;
    loading: boolean;
    onCreate: () => void;
    setName: (value: string) => void;

}

export type Family = {
  id: string
  name: string
  created_by: string
  role: 'admin' | 'member'
}

export type FamilyEditProps = {
  color: string
  emoji: string
  name: string
  setName: (v: string) => void
  setEmoji: (v: string) => void
  setColor: (v: string) => void
  onSave: () => void
  saving: boolean 
}

export type FamilyProps = {
  id: string
  isAdmin: boolean
  family: {
    name: string;
    created_by: string;
    color: string;
    emoji: string;
} | null
  members: MemberProfiles[]
  getMemberRoleLabel: (member: MemberProfiles) => any
  formatJoinedAt: (iso: string) => string
  onPromote: (member: MemberProfiles) => Promise<void>
  onRemoveMember: (member: MemberProfiles) => Promise<void>
  onLeaveFamily: () => void
  onDeleteFamily: () => void
}