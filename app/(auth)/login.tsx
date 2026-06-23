import LoginPage from '@/src/components/features/auth/Login';
import { useGoogleAuth } from '@/src/hooks/useGoogleAuth';
import { login } from '@/src/lib/auth';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { Alert, TextInput } from 'react-native';
import { LoginErrors } from '../../src/types/form.type';
import { validateLogin } from '../../src/util/validations';

export default function Index() {
  const {signInWithGoogle} = useGoogleAuth()
  const { pendingInvite } = useLocalSearchParams<{ pendingInvite?: string }>()
  const router = useRouter();
  const emailRef = useRef<TextInput>(null);
  const passwordRef = useRef<TextInput>(null);
  const [fields, setFields] = useState({
      email: '', password: '',
    });

  const [errors, setErrors]     = useState<LoginErrors>({});
  const [loading, setLoading]   = useState(false);
  const [loadingGoogle, setLoadingGoogle]   = useState(false);

  const handleChange = (field: keyof LoginErrors) => (text: string) => {
      setFields(prev => ({ ...prev, [field]: text }));
      if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }));
    };

  const handleLogin = async () => {
    const validationErrors = validateLogin(fields);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    const res = await login( fields.email, fields.password );
    setLoading(false);

    if (!res.success) {
    Alert.alert('Erro', res.msg)
    return
  }

  // ← Se veio do accept-invite, redireciona de volta
  if (pendingInvite) {
    router.replace({
      pathname: '/(auth)/accept-invite',
      params: { token: pendingInvite }
    })
    return
  }
  };

  const handleGoogleLogin = async () => {
    try {
      setLoadingGoogle(true)
      const res = await signInWithGoogle()
      setLoadingGoogle(false)
      console.log(res);
      
      if (!res.success) Alert.alert('Google Login', res.msg)
    } catch (error: any) {
      console.log('Código: ', error.code);
      console.log('Mensagem: ', error.message);
      
    }

  }

  return (
    <LoginPage email={fields.email} password={fields.password} emailRef={emailRef} passwordRef={passwordRef} errors={errors} loading={loading} loadingGoogle={loadingGoogle} onChange={handleChange} onGoogleLogin={handleGoogleLogin} onLogin={handleLogin} pendingInvite={pendingInvite} />
  )
    
}

