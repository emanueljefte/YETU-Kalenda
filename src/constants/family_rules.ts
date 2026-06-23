import { User, Users } from "lucide-react-native";

export const FAMILY_ROLES = [
  { key: 'pai', label: 'Pai', Icon: User },
  { key: 'mae', label: 'Mãe', Icon: User },
  { key: 'filho', label: 'Filho', Icon: User },
  { key: 'filha', label: 'Filha', Icon: User },
  { key: 'outro', label: 'Outro', Icon: Users },
] as const;

export const FAMILY_COLORS = [
  '#005da7', '#10B981', '#F59E0B',
  '#EF4444', '#8B5CF6', '#EC4899',
  '#0EA5E9', '#14B8A6', '#F97316',
]

export const FAMILY_EMOJIS = ['👨‍👩‍👧‍👦', '🏠', '❤️', '⭐', '🌟', '🎯', '🌈', '🦁', '🌺']

export const ROLE_LABEL: Record<string, string> = {
  pai:   'Pai',
  mae:   'Mãe',
  filho: 'Filho',
  filha: 'Filha',
  outro: 'Outro'
}