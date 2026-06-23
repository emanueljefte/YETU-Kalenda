import NotificationsPage from "@/src/components/features/notification/Notifications";
import RenderItemNotificationView from "@/src/components/ui/RenderItemNotification";
import { useNotifications } from "@/src/hooks/useNotification";
import { useState } from "react";
import { Alert } from "react-native";

export default function notifications() {
  const [modalVisible, setModalVisible] = useState(false);
    const { scheduledRequests, cancelNotification, clearAll, loadNotifications } = useNotifications();
  
    const handleCancel = (id: string) => {
      Alert.alert(
        "Cancelar Alerta",
        "Deseja remover esta notificação agendada?",
        [
          { text: "Não", style: "cancel" },
          { text: "Sim", onPress: () => cancelNotification(id), style: "destructive" }
        ]
      );
    };
  
    const renderItem = ({ item }: { item: any }) => {
      const trigger = item.trigger;
      const date = trigger?.value ? new Date(trigger.value).toLocaleString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      }) : 'Agendado';
  
      return (
        <RenderItemNotificationView date={date} item={item} onCancel={handleCancel} />
      );
    };
  return (
    <NotificationsPage clearAll={clearAll} loadNotifications={loadNotifications} modalVisible={modalVisible} renderItem={renderItem} scheduledRequests={scheduledRequests} setModalVisible={setModalVisible} />
    
  )
}
