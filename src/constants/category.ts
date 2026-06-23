import { Briefcase, Heart, Home, MoreHorizontal, ShoppingBasket } from "lucide-react-native";

export const PRIORITY_COLOR = {
  low:    '#10B981',
  medium: '#F59E0B',
  high:   '#EF4444'
}

export const PRIORITY_LABEL = {
  low:    'Baixa',
  medium: 'Média',
  high:   'Alta'
}

export const STATUS_LABEL = {
  pending:     'Pendente',
  in_progress: 'Em progresso',
  done:        'Concluída'
}

export const STATUS_COLOR = {
  pending:     '#F59E0B',
  in_progress: '#005da7',
  done:        '#10B981'
}

export const STATUS_NEXT: Record<string, 'pending' | 'in_progress' | 'done'> = {
  pending:     'in_progress',
  in_progress: 'done',
  done:        'pending'
}

export const STATUS_NEXT_LABEL: Record<string, string> = {
  pending:     'Iniciar tarefa',
  in_progress: 'Marcar como concluída',
  done:        'Reabrir tarefa'
}

export const CATEGORY_CONFIG: Record<string, { label: string; Icon: any; color: string; bg: string }> = {
  mercado:  { label: 'Mercado',  Icon: ShoppingBasket, color: '#8f4e00', bg: '#FFDCC2' },
  casa:     { label: 'Casa',     Icon: Home,           color: '#059669', bg: '#D1FAE5' },
  trabalho: { label: 'Trabalho', Icon: Briefcase,      color: '#7C3AED', bg: '#EDE9FE' },
  saude:    { label: 'Saúde',    Icon: Heart,          color: '#DB2777', bg: '#FCE7F3' },
  geral:    { label: 'Geral',    Icon: MoreHorizontal, color: '#005da7', bg: '#D4E3FF' },
}

export type Priority = 'low' | 'medium' | 'high'

export const PRIORITIES: { key: Priority; label: string; color: string }[] = [
  { key: 'low',    label: 'Baixa',  color: '#10B981' },
  { key: 'medium', label: 'Média',  color: '#94753f' },
  { key: 'high',   label: 'Alta',   color: '#EF4444' },
]

export const CATEGORIES = [
  { id: 'mercado',  label: 'Mercado',  Icon: ShoppingBasket, color: '#8f4e00', bg: '#FFDCC2' },
  { id: 'casa',     label: 'Casa',     Icon: Home,           color: '#059669', bg: '#D1FAE5' },
  { id: 'trabalho', label: 'Trabalho', Icon: Briefcase,      color: '#7C3AED', bg: '#EDE9FE' },
  { id: 'saude',    label: 'Saúde',    Icon: Heart,          color: '#DB2777', bg: '#FCE7F3' },
  { id: 'geral',    label: 'Geral',    Icon: MoreHorizontal, color: '#005da7', bg: '#D4E3FF' },
]

export type Status   = 'pending' | 'in_progress' | 'done'

export const STATUSES: { key: Status; label: string; color: string }[] = [
  { key: 'pending',     label: 'Pendente',      color: '#F59E0B' },
  { key: 'in_progress', label: 'Em progresso',  color: '#005da7' },
  { key: 'done',        label: 'Concluída',      color: '#10B981' },
]