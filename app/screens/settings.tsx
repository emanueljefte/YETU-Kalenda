import SettingsPage from '@/src/components/features/profile/Settings';
import { useAuth } from '@/src/providers/AuthContext';
import { useState } from 'react';
import { Alert } from 'react-native';

export default function Settings() {
  const { profile, session, logoutProfile } = useAuth();
  const [loadingSignOut, setLoadingSignOut] = useState(false);

  const handleSignOut = () => {
    Alert.alert(
      'Terminar Sessão',
      'Tens a certeza que desejas sair da tua conta familiar?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Sair', 
          style: 'destructive', 
          onPress: async () => {
            setLoadingSignOut(true);
            try {
              await logoutProfile()
            } catch (error) {
              Alert.alert('Erro', 'Não foi possível terminar a sessão.');
              setLoadingSignOut(false);
            }
          } 
        }
      ]
    );
  };
  return (
    <SettingsPage loadingSignOut={loadingSignOut} onSignOut={handleSignOut} profile={profile} sessionEmail={session?.user.email!} />
  )
}
