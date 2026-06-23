
import RegisterPage from '@/src/components/features/auth/Register';
import WelcomeModal from '@/src/components/ui/Welcome';
import { PRESET_AVATARS } from '@/src/constants/avatar';
import { register } from '@/src/lib/auth';
import { Role } from '@/src/types/auth.types';
import { Asset } from 'expo-asset';
import * as ImagePicker from 'expo-image-picker';
import { router, useLocalSearchParams } from 'expo-router';
import { useRef, useState } from 'react';
import {
  Alert,
  ScrollView,
  TextInput
} from 'react-native';
import { FormErrors, FormFields } from '../../src/types/form.type';
import { validate } from '../../src/util/validations';


export default function Index() {
  const [errors, setErrors]       = useState<FormErrors>({});
  const [loading, setLoading]     = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { pendingInvite } = useLocalSearchParams<{ pendingInvite?: string }>()


  const [fields, setFields] = useState<FormFields>({
    name: '', email: '', image: '', role: '', password: '', passwordConfirm: ''
  });

  // Avatar
  const [selectedAvatar, setSelectedAvatar] = useState<number | null>(0); // índice do preset
  const [customAvatar, setCustomAvatar]     = useState<string | null>(null); // URI da galeria

  // Papel na família
  const [role, setRole]           = useState<Role>(null);
  const [customRole, setCustomRole] = useState('');

  const emailRef           = useRef<TextInput>(null);
  const passwordRef        = useRef<TextInput>(null);
  const passwordConfirmRef = useRef<TextInput>(null);
  const scrollRef          = useRef<ScrollView>(null);

  // ─── Handlers ────────────────────────────────────────────────

  const handleChange = (field: keyof FormFields) => (text: string) => {
    setFields(prev => ({ ...prev, [field]: text }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }));
  };

  const handleSelectPresetAvatar = (index: number) => {
    setSelectedAvatar(index);
    setCustomAvatar(null); 
  };

  const getAvatarUri = async (index: number): Promise<string> => {
  const asset = Asset.fromModule(PRESET_AVATARS[index]);
  await asset.downloadAsync();
  return asset.localUri!;
};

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

    if (!result.canceled && result.assets[0]) {
      setCustomAvatar(result.assets[0].uri);
      setSelectedAvatar(null); // desmarca preset
    }
  };

  const handleRegister = async () => {
    const validationErrors = validate(fields);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    fields.image = (selectedAvatar !== null
  ? await getAvatarUri(selectedAvatar)
  : customAvatar) as string; 

    if (!role) {
      Alert.alert('Papel na família', 'Por favor, escolha seu papel na família.');
      return;
    }
    if (role === 'outro' && !customRole.trim()) {
      Alert.alert('Papel na família', 'Por favor, descreva seu papel.');
      return;
    }

    setLoading(true);
     const res = await register({
    name: fields.name!,
    email: fields.email,
    password: fields.password,
    avatar_url: fields.image,
    member_role: role,
    custom_role: role === 'outro' ? customRole : undefined
  })
  setLoading(false)

  if (!res.success) {
    Alert.alert('Erro', res.msg)
    return
  }

  // ← Se veio de um convite, redireciona para aceitar
  if (pendingInvite) {
    router.replace({
      pathname: '/(auth)/accept-invite',
      params: { token: pendingInvite }
    })
    return
  }

  setSubmitted(true)
  };

  // ─── Success screen ──────────────────────────────────────────

  if (submitted) {
    return (
      <WelcomeModal name={fields?.name!} setSubmitted={setSubmitted} />
    );
  }

  // ─── Render ──────────────────────────────────────────────────

  return (
    <RegisterPage customAvatar={customAvatar} customRole={customRole} emailRef={emailRef} errors={errors} fields={fields} loading={loading} onChange={handleChange} onPickImage={handlePickImage} onRegister={handleRegister} onSelectPresetAvatar={handleSelectPresetAvatar} passwordConfirmRef={passwordConfirmRef} passwordRef={passwordRef}  role={role} scrollRef={scrollRef} selectedAvatar={selectedAvatar} setCustomRole={setCustomRole} setRole={setRole}/>
  );
}

