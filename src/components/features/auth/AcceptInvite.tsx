import { useTheme } from '@/src/providers/ThemeContext'
import { AcceptInviteProps } from '@/src/types/auth.types'
import { CheckCircle, XCircle } from 'lucide-react-native'
import { ActivityIndicator, Text, View } from 'react-native'

export default function AcceptInvitePage({loading, processing, result} : AcceptInviteProps) {
  const {theme} = useTheme()
    if (loading || processing) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 }}>
                <ActivityIndicator size="large" color={theme.primaryAlpha} />
                <Text style={{ color: '#94A3B8', fontSize: 14 }}>
                {loading ? 'A verificar sessão...' : 'A processar convite...'}
                </Text>
            </View>
        )
  }
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 }}>
      {result === 'success'
        ? <>
            <CheckCircle size={48} color="#10B981" />
            <Text style={{ fontSize: 20, fontWeight: '700' }}>Bem-vindo à família!</Text>
          </>
        : <>
            <XCircle size={48} color="#EF4444" />
            <Text style={{ fontSize: 20, fontWeight: '700' }}>Convite inválido ou expirado</Text>
          </>
      }
    </View>
  )
}