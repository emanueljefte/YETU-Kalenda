import CompleteProfilePage from "@/src/components/features/auth/CompleteProfile";
import { supabase } from "@/src/lib/supabase";
import { useAuth } from "@/src/providers/AuthContext";
import { Role } from "@/src/types/auth.types";
import * as ImagePicker from 'expo-image-picker';
import { router } from "expo-router";
import { useState } from "react";
import { Alert } from "react-native";

export default function Index() {
  const { profile, refreshProfile } = useAuth()
  
  const [role, setRole] = useState<Role>(null)
  const [customRole, setCustomRole] = useState('')
  const [loading, setLoading] = useState(false)

  const [name, setName] = useState(profile?.name || '');
  const [image, setImage] = useState(profile?.avatar_url || '');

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
    if (!role) return

    setLoading(true)
    await supabase
      .from('profiles')
      .update({
        member_role: role,
        custom_role: role === 'outro' ? customRole : null
      })
      .eq('id', profile!.id)

      setLoading(false)
    await refreshProfile()
    router.replace('/(tabs)')
  }
return (
  <CompleteProfilePage onSave={handleSave} customRole={customRole} email={profile?.email!} image={image} loading={loading} name={name} onPickImage={handlePickImage} role={role} setCustomRole={setCustomRole} setName={setName} setRole={setRole} />
)
  
}

