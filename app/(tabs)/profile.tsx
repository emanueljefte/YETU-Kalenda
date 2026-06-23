import { ProfilePage } from '@/src/components/features/tabs/profile';
import { useFamily } from '@/src/hooks/useFamily';
import { useAuth } from '@/src/providers/AuthContext';
import { Database } from '@/src/types/database.types';
import { MenuItemsProps } from '@/src/types/profile.types';
import { router } from 'expo-router';
import { Bell, Edit3, Settings } from 'lucide-react-native';
import { useMemo, useState } from 'react';

export default function Index() {
  const {profile, } = useAuth()
    const {members} = useFamily()
    const [events, setEvents]   = useState<Database['public']['Tables']['events']['Row'][]>([])
      const today = new Date()
    
    // Eventos do mês atual
    const monthEvents = useMemo(() => {
      return events.filter(e => {
        const d = new Date(e.start_at)
        return d.getMonth() === today.getMonth() &&
                d.getFullYear() === today.getFullYear()
      }).length
    }, [events])

    const membersFamily = members.length

  const handlePress = (item: MenuItemsProps) => {
    if (item.path) router.push(item.path as any);
  };
  
  
  const menuItems: MenuItemsProps[] = [
    { title: 'Editar Perfil', subtitle: 'Dados pessoais e foto', icon: Edit3, color: '#d4e3ff', iconColor: '#005da7', path: 'modals/edit-profile' },
    { title: 'Notificações', subtitle: 'Alertas e lembretes', icon: Bell, color: '#ffdcc2', iconColor: '#8f4e00', path: 'screens/notifications' },
    { title: 'Configurações', subtitle: 'Privacidade e conta', icon: Settings, color: '#69f9e6', iconColor: '#00685e', path: 'screens/settings' },
  ];
  return <ProfilePage membersFamily={membersFamily} menuItems={menuItems} monthEvents={monthEvents} onPress={handlePress} profile={profile as any} />;
}
