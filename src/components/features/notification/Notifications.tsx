import Index from '@/app/modals/add-notification';
import { useTheme } from '@/src/providers/ThemeContext';
import { NotificationProps } from '@/src/types/notification.type';
import { router } from 'expo-router';
import { BellOff, ChevronLeft, Plus } from 'lucide-react-native';
import { FlatList, Modal, Platform, SafeAreaView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function NotificationsPage({clearAll, loadNotifications, modalVisible, renderItem, scheduledRequests, setModalVisible} : NotificationProps) {
  const {theme} = useTheme()
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />
      
      {/* Header Corrigido e Alinhado */}
      <View style={[styles.header, {backgroundColor: theme.primary}]}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.canGoBack() ? router.back() : router.replace('/(tabs)')}
          >
            <ChevronLeft size={24} color="#ffffff" />
          </TouchableOpacity>
          <View>
            <Text style={styles.headerTitle}>Novo Alerta Familiar</Text>
          <Text style={styles.headerSubtitle}>Gerencie seus alertas e lembretes</Text>
          </View>
        </View>
      </View>

      {scheduledRequests.length > 0 ? (
        <View style={styles.listWrapper}>
          <View style={styles.listHeader}>
            <View style={styles.countBadge}>
              <Text style={styles.countText}>{scheduledRequests.length} Agendadas</Text>
            </View>
            <TouchableOpacity onPress={clearAll} activeOpacity={0.7}>
              <Text style={styles.clearAllText}>Limpar Tudo</Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={scheduledRequests}
            keyExtractor={(item) => item.identifier}
            renderItem={renderItem}
            contentContainerStyle={styles.listContent}
            onRefresh={loadNotifications}
            refreshing={false}
            showsVerticalScrollIndicator={false}
          />
        </View>
      ) : (
        <View style={styles.emptyState}>
          <View style={styles.emptyIconCircle}>
            <BellOff size={32} color="#94A3B8" strokeWidth={1.5} />
          </View>
          <Text style={styles.emptyTitle}>Tudo silenciado por aqui</Text>
          <Text style={styles.emptySubtitle}>
            Você não tem notificações agendadas para os próximos dias.
          </Text>
        </View>
      )}

      {/* Botão Flutuante (FAB) */}
      <TouchableOpacity 
        style={[styles.fab, {backgroundColor: theme.primary}]} 
        onPress={() => router.push('/modals/add-notification')}
        activeOpacity={0.85}
      >
        <Plus size={24} color="#FFF" />
      </TouchableOpacity>

      {/* Modal de Criação */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setModalVisible(false)}
      >
        <Index />
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F8FAFC'
  },
  header: { backgroundColor: '#005da7', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, paddingTop: Platform.OS === 'ios' ? 12 : 30 },
    headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  backButton: {
    padding: 4,
    marginLeft: -4, // Ajusta o toque para as bordas do app
  },
  headerTitle: {
    fontSize: 26, // Ligeiramente ajustado para harmonizar com a seta lateral
    fontWeight: '700',
    color: '#FFF',
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#9eb2ce',
    marginTop: 6,
    
  },
  listWrapper: {
    flex: 1,
  },
  listContent: { 
    paddingHorizontal: 16,
    paddingBottom: 100, 
    gap: 10 
  },
  listHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    paddingHorizontal: 16, 
    marginTop: 16,
    marginBottom: 10,
  },
  countBadge: {
    backgroundColor: '#E2E8F0',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 20,
  },
  countText: { 
    fontSize: 12, 
    fontWeight: '600', 
    color: '#475569', 
  },
  clearAllText: { 
    fontSize: 13, 
    fontWeight: '600', 
    color: '#EF4444',
  },
  
  emptyState: { 
    flex: 1, 
    alignItems: 'center', 
    justifyContent: 'center',
    padding: 32, 
    paddingBottom: 80, 
  },
  emptyIconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  emptyTitle: { 
    fontSize: 16, 
    fontWeight: '600', 
    color: '#1E293B', 
    textAlign: 'center' 
  },
  emptySubtitle: { 
    fontSize: 13, 
    color: '#64748B', 
    textAlign: 'center', 
    lineHeight: 18,
    marginTop: 4,
    paddingHorizontal: 16,
  },
  fab: {
    position: 'absolute',
    bottom: 74,
    right: 24,
    backgroundColor: '#005da7',
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#005da7',
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  }
});