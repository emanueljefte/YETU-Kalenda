import { router } from 'expo-router';
import { CheckCircle } from 'lucide-react-native';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function WelcomeModal({name, setSubmitted}: {name: string, setSubmitted: (status: boolean) => void}) {
  return (
    <View style={styles.successContainer}>
      {/* Um círculo de fundo sutil para o ícone */}
      <View style={styles.iconCircle}>
        <CheckCircle width={40} height={40} color="#10B981" />
      </View>
      
      <Text style={styles.successTitle}>Tudo pronto!</Text>
      
      <Text style={styles.successSubtitle}>
        Sua conta foi criada, <Text style={styles.nameHighlight}>{name?.split(' ')[0]}</Text>.{"\n"}
        Seja bem-vindo à família! 🚀
      </Text>

      {/* Botão Principal de Entrada */}
      <TouchableOpacity 
        style={styles.buttonEntrar}
        onPress={() => {
          setSubmitted(false);
          router.replace('/(tabs)')
        }}
      >
        <Text style={styles.buttonEntrarText}>Começar a usar</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  successContainer: {
    flex: 1,
    backgroundColor: '#F9FAFB', // Um cinza bem claro, quase branco, que destaca os elementos
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#D1FAE5', // Fundo verde bem clarinho
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    // Sombra suave para dar profundidade
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  successTitle: {
    fontSize: 28,
    fontWeight: '800', // Fonte bem marcante
    color: '#111827',
    marginBottom: 12,
    textAlign: 'center',
  },
  successSubtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 48,
    paddingHorizontal: 20,
  },
  nameHighlight: {
    color: '#111827',
    fontWeight: '600',
  },
  buttonEntrar: {
    backgroundColor: '#4F46E5', // Substitua pela cor identidade da sua marca
    paddingVertical: 16,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonEntrarText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});