import * as Notifications from 'expo-notifications';
import { useEffect, useState } from 'react';

export const useNotifications = () => {
  const [scheduledRequests, setScheduledRequests] = useState<Notifications.NotificationRequest[]>([]);

  const loadNotifications = async () => {
    // Busca todas as notificações agendadas no aparelho
    const scheduled = await Notifications.getAllScheduledNotificationsAsync();
    setScheduledRequests(scheduled);
  };

  const cancelNotification = async (id: string) => {
    await Notifications.cancelScheduledNotificationAsync(id);
    await loadNotifications(); // Atualiza a lista
  };

  const clearAll = async () => {
    await Notifications.cancelAllScheduledNotificationsAsync();
    setScheduledRequests([]);
  };

  useEffect(() => {
    loadNotifications();
  }, []);

  return { scheduledRequests, loadNotifications, cancelNotification, clearAll };
};