import { useTheme } from '@/src/providers/ThemeContext';
import { router } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { Text, TouchableOpacity, View } from 'react-native';

export default function Header({title, subtitle, showIconBack=false}:{title: string, subtitle?: string, showIconBack?: boolean}) {
  const {theme} = useTheme()
  const handleBack = () => {
    // Só tenta voltar se houver uma tela anterior no histórico
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)');
      console.log("Não há telas anteriores para voltar.");
    }
  };

  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', marginVertical: 20}}>
      <View style={{position: 'absolute', left: 0, zIndex: 10}}>
      {showIconBack && (
        <TouchableOpacity onPress={handleBack}>
          <ArrowLeft size={24} color="#1E293B" />
        </TouchableOpacity>
      )}
      </View>

        <View style={{alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontSize: 32, fontWeight: 'bold', color: theme.primary }}>{title}</Text>
          { subtitle && <Text style={{ fontSize: 16, color: '#414751', marginTop: 6 }}>{subtitle}</Text>}
        </View>
    </View>
  )
}