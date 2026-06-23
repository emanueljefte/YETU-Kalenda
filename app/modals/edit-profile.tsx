import { FAMILY_ROLES } from '@/src/constants/family_rules';
import { updateProfile } from '@/src/lib/auth';
import { useAuth } from '@/src/providers/AuthContext';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import ProfileEditPage from '../../src/components/features/profile/ProfileEdit';

export default function Index() {
  const { refreshProfile, profile,  } = useAuth();
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState(profile?.name || '');
  const [role, setRole] = useState(profile?.member_role || '');
  const [customRole, setCustomRole] = useState(profile?.custom_role || '');
  const [image, setImage] = useState(profile?.avatar_url || '');

  // Inicializa o estado com base no papel atual
  useEffect(() => {
    if (profile) {
      const isPresetRole = FAMILY_ROLES.some(r => r.key === profile?.member_role);
      if (!isPresetRole) {
        setRole('outro');
        setCustomRole(profile?.custom_role as string);
      }
    }
  }, [profile]);

  const handlePickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
            Alert.alert('Permissão necessária', 'Precisamos acessar sua galeria para escolher uma foto.');
            return;
          }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled) setImage(result.assets[0].uri);
  };

  const handleSave = async () => {
    if (!name.trim()) return Alert.alert('Erro', 'O nome não pode estar vazio.');
    
    setLoading(true);
    try {
      const res = await updateProfile(profile?.id as string, {name: name.trim(), member_role: role.trim() as any, custom_role: customRole.trim(), avatar_url: image})
      setLoading(false)

  if (!res.success) {
    Alert.alert('Erro', res.msg)
    return
  }

  await refreshProfile()

  // Usa canGoBack antes de tentar voltar
  if (router.canGoBack()) {
    router.back()
  } else {
    router.replace('/(tabs)')
  }
    } catch (err) {
      Alert.alert('Erro', 'Não foi possível salvar as alterações.');
    } finally {
      setLoading(false);
    }
  };
  return (
    <ProfileEditPage customRole={customRole} email={profile?.email!} image={image} loading={loading} name={name} onPickImage={handlePickImage} onSave={handleSave} role={role} setCustomRole={setCustomRole} setName={setName} setRole={setRole}  />
  )
}