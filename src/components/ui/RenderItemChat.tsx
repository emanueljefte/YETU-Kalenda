import { RenderItemChatProps } from '@/src/types/member.type'
import { formatDate, formatEventTime } from '@/src/util/formatations'
import { Image, StyleSheet, Text, View } from 'react-native'



export default function RenderItemChat({isGrouped, isLastInGroup, isOwn, msg, showDate, type} : RenderItemChatProps) {
  return (
    <>
        {/* Separador de data */}
        {showDate && (
          <View style={styles.dateSeparator}>
            <View style={styles.dateSeparatorLine} />
            <Text style={styles.dateSeparatorText}>{formatDate(msg.created_at)}</Text>
            <View style={styles.dateSeparatorLine} />
          </View>
        )}

        <View style={[
          styles.messageRow,
          isOwn ? styles.messageRowOwn : styles.messageRowOther,
          isGrouped && { marginTop: 2 }
        ]}>
          {/* Avatar — só mostra no último da sequência */}
          {!isOwn && (
            <View style={styles.avatarSlot}>
              {isLastInGroup && (
                msg.profiles?.avatar_url
                  ? <Image source={{ uri: msg.profiles.avatar_url }} style={styles.avatar} />
                  : (
                    <View style={[styles.avatar, styles.avatarFallback]}>
                      <Text style={styles.avatarFallbackText}>
                        {msg.profiles?.name?.charAt(0).toUpperCase()}
                      </Text>
                    </View>
                  )
              )}
            </View>
          )}

          <View style={styles.bubbleWrapper}>
            {/* Nome — só no grupo e no primeiro da sequência */}
            {!isOwn && type === 'group' && !isGrouped && (
              <Text style={styles.bubbleSender}>{msg.profiles?.name}</Text>
            )}

            <View style={[
              styles.bubble,
              isOwn ? styles.bubbleOwn : styles.bubbleOther,
              isOwn && isLastInGroup && styles.bubbleOwnLast,
              !isOwn && isLastInGroup && styles.bubbleOtherLast,
            ]}>
              <Text style={[styles.bubbleText, isOwn && styles.bubbleTextOwn]}>
                {msg.content}
              </Text>
              <Text style={[styles.bubbleTime, isOwn && styles.bubbleTimeOwn]}>
                {formatEventTime(msg.created_at)}
              </Text>
            </View>
          </View>
        </View>
      </>
  )
}

const styles = StyleSheet.create({
     // Separador de data
  dateSeparator:     { flexDirection: 'row', alignItems: 'center', gap: 8, marginVertical: 16, paddingHorizontal: 4 },
  dateSeparatorLine: { flex: 1, height: 1, backgroundColor: '#E5E7EB' },
  dateSeparatorText: { fontSize: 11, fontWeight: '600', color: '#94A3B8' },

// Avatar
  avatarSlot:        { width: 28, alignItems: 'center' },
  avatar:            { width: 28, height: 28, borderRadius: 14 },
  avatarFallback:    { backgroundColor: '#DBEAFE', alignItems: 'center', justifyContent: 'center' },
  avatarFallbackText:{ fontSize: 11, fontWeight: '700', color: '#005da7' },

   // Bubble
  bubbleWrapper:    { maxWidth: '75%', gap: 2 },
  bubbleSender:     { fontSize: 11, fontWeight: '700', color: '#005da7', marginLeft: 4, marginBottom: 2 },
  bubble:           { padding: 10, borderRadius: 16, gap: 2 },
  bubbleOwn:        { backgroundColor: '#005da7', borderBottomRightRadius: 4 },
  bubbleOther:      { backgroundColor: '#fff', borderBottomLeftRadius: 4 },
  bubbleOwnLast:    { borderBottomRightRadius: 4 },
  bubbleOtherLast:  { borderBottomLeftRadius: 4 },
  bubbleText:       { fontSize: 15, color: '#111827', lineHeight: 20 },
  bubbleTextOwn:    { color: '#fff' },
  bubbleTime:       { fontSize: 10, color: '#94A3B8', alignSelf: 'flex-end' },
  bubbleTimeOwn:    { color: 'rgba(255,255,255,0.6)' },

  // Row da mensagem
  messageRow:      { flexDirection: 'row', alignItems: 'flex-end', marginTop: 6, gap: 6 },
  messageRowOwn:   { justifyContent: 'flex-end' },
  messageRowOther: { justifyContent: 'flex-start' },
})