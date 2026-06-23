import { RenderItemNotificationProps } from '@/src/types/notification.type'
import { Bell, Clock, Trash2 } from 'lucide-react-native'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

export default function RenderItemNotificationView({item, date, onCancel} : RenderItemNotificationProps) {
  return (
    <View style={styles.notificationCard}>
          <View style={styles.cardMainContent}>
            <View style={styles.iconCircle}>
              <Bell size={18} color="#005da7" />
            </View>
            
            <View style={styles.content}>
              <Text style={styles.title} numberOfLines={1}>
                {item.content.title || 'Lembrete Familiar'}
              </Text>
              <Text style={styles.body} numberOfLines={2}>
                {item.content.body}
              </Text>
              
              <View style={styles.timeRow}>
                <Clock size={12} color="#64748B" />
                <Text style={styles.timeText}>{date}</Text>
              </View>
            </View>
          </View>
  
          <TouchableOpacity
            onPress={() => onCancel(item.identifier)}
            style={styles.deleteBtn}
            activeOpacity={0.6}
          >
            <Trash2 size={16} color="#EF4444" />
          </TouchableOpacity>
        </View>
  )
}

const styles = StyleSheet.create({
  deleteBtn: { 
    padding: 8,
    backgroundColor: '#FEF2F2',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: { 
    fontSize: 13, 
    color: '#475569', 
    lineHeight: 18 
  },
  timeRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 4, 
    marginTop: 6 
  },
  timeText: { 
    fontSize: 11, 
    color: '#64748B', 
    fontWeight: '500' 
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  content: { 
    flex: 1, 
    marginLeft: 12, 
    marginRight: 8,
    gap: 2 
  },
  notificationCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 1,
  },
  cardMainContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  title: { 
    fontSize: 15, 
    fontWeight: '600', 
    color: '#0F172A',
    letterSpacing: -0.2
  },
})