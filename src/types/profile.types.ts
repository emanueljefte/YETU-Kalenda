import { LucideIcon } from "lucide-react-native";

export interface MenuItemsProps {
     title: string;
    subtitle: string;
    icon: LucideIcon;
    color: string;
    iconColor: string;
    path: string;
}

export type Profile = {
  id: string
  name: string
  email: string
  avatar_url: string | null
  push_token: string | null
  member_role: 'pai' | 'mae' | 'filho' | 'filha' | 'outro' | null
  custom_role: string | null
}

export type ProfileEditProps = {
  onPickImage: () => void
  image: string
  name: string
  email: string
  setName: (v: string) => void
  role: string
  setRole: (v: string) => void
  customRole: string
  setCustomRole: (v: string) => void
  onSave: () => void
  loading: boolean
}

export interface SettingItemProps {
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ size: number; color: string }>;
  color: string;
  iconColor: string;
  path?: string;
  onPress?: () => void;
}

export type SettingsProps = {
  profile: Profile | null
  sessionEmail: string
  loadingSignOut: boolean
  onSignOut: () => void
}