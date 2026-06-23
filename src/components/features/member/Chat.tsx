import { ChatProps } from '@/src/types/member.type'
import { router } from 'expo-router'
import { ChevronLeft, MoreVertical, Send, Users as UsersIcon } from 'lucide-react-native'
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView, Platform,
  SafeAreaView,
  StyleSheet,
  Text, TextInput, TouchableOpacity,
  View
} from 'react-native'

export default function ChatPage({flatListRef, inputRef, messages, name, onSend, renderItem, scrollToBottom, sending, setText, text, type} : ChatProps) {
  return (
    <SafeAreaView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ChevronLeft size={24} color="#fff" />
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          {type === 'group' && (
            <View style={styles.groupAvatarHeader}>
              <UsersIcon size={18} color="#fff" />
            </View>
          )}
          <View>
            <Text style={styles.headerTitle} numberOfLines={1}>{name}</Text>
            <Text style={styles.headerSub}>
              {type === 'group' ? 'Grupo familiar' : 'Mensagem direta'}
            </Text>
          </View>
        </View>

        <TouchableOpacity style={styles.headerAction}>
          <MoreVertical size={22} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Chat + Input dentro do KeyboardAvoidingView */}
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        {/* Mensagens */}
        {messages.length === 0 ? (
          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}>
              {type === 'group'
                ? <UsersIcon size={32} color="#005da7" />
                : <Text style={{ fontSize: 32 }}>💬</Text>
              }
            </View>
            <Text style={styles.emptyTitle}>
              {type === 'group' ? 'Conversa da família' : `Conversa com ${name}`}
            </Text>
            <Text style={styles.emptySubtitle}>
              Nenhuma mensagem ainda. Sê o primeiro a escrever!
            </Text>
          </View>
        ) : (
          <FlatList
            ref={flatListRef}
            data={messages}
            keyExtractor={item => item.id}
            renderItem={renderItem}
            contentContainerStyle={styles.messagesList}
            onContentSizeChange={() => scrollToBottom(false)}
            onLayout={() => scrollToBottom(false)}
            showsVerticalScrollIndicator={false}
            maintainVisibleContentPosition={{
              minIndexForVisible: 0,
              autoscrollToTopThreshold: 100
            }}
          />
        )}

        {/* Input */}
        <View style={styles.inputWrapper}>
          <TextInput
            ref={inputRef}
            style={styles.input}
            value={text}
            onChangeText={setText}
            placeholder="Escreve uma mensagem..."
            placeholderTextColor="#94A3B8"
            multiline
            maxLength={1000}
            onFocus={() => scrollToBottom()}
          />
          <TouchableOpacity
            style={[styles.sendButton, (!text.trim() || sending) && styles.sendButtonDisabled]}
            onPress={onSend}
            disabled={!text.trim() || sending}
            activeOpacity={0.8}
          >
            {sending
              ? <ActivityIndicator size="small" color="#fff" />
              : <Send size={18} color="#fff" />
            }
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>

    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container:  { flex: 1, backgroundColor: '#F0F4F8', paddingBottom: 24 },
  flex:       { flex: 1 },

  // Header
  header:           { backgroundColor: '#005da7', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 24, paddingTop: 30, gap: 10 },
  backButton:       { padding: 4 },
  headerCenter:     { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 },
  groupAvatarHeader:{ width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  headerTitle:      { fontSize: 16, fontWeight: '700', color: '#fff' },
  headerSub:        { fontSize: 11, color: 'rgba(255,255,255,0.7)' },
  headerAction:     { padding: 4 },

  // Mensagens
  messagesList: { paddingHorizontal: 12, paddingVertical: 16, gap: 0 },

  // Empty
  emptyState:    { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12, padding: 32 },
  emptyIcon:     { width: 72, height: 72, borderRadius: 36, backgroundColor: '#EFF6FF', alignItems: 'center', justifyContent: 'center' },
  emptyTitle:    { fontSize: 17, fontWeight: '700', color: '#111827', textAlign: 'center' },
  emptySubtitle: { fontSize: 14, color: '#6B7280', textAlign: 'center', lineHeight: 20 },

  // Input
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
    padding: 12,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  input: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 15,
    color: '#111827',
    maxHeight: 120,
    minHeight: 44,
  },
  sendButton:         { width: 44, height: 44, borderRadius: 22, backgroundColor: '#005da7', alignItems: 'center', justifyContent: 'center' },
  sendButtonDisabled: { backgroundColor: '#CBD5E1' },
})