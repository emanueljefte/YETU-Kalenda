// src/components/FamilySelector.tsx
import { useAuth } from '@/src/providers/AuthContext'
import { useTheme } from '@/src/providers/ThemeContext'
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'

export default function FamilySelector() {
  const { families, familyId, switchFamily } = useAuth()
  const {theme} = useTheme()
  // Só mostra se tiver mais de uma família
  if (!families || families.length <= 1) return null

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {families.map(family => {
        const isActive = familyId === family.id
        const chipColor = (family as any).color ?? theme.primary
        return (
          <TouchableOpacity
            key={family.id}
            style={[styles.chip, isActive && { backgroundColor: chipColor, borderColor: chipColor }]}
            onPress={() => switchFamily(family.id)}
            activeOpacity={0.8}
          >
            <Text style={[styles.chipText, isActive && styles.chipTextActive]}>
             {(family as any).emoji ?? '👨‍👩‍👧‍👦'} {family.name}
            </Text>
            {family.role === 'admin' && (
              <View style={[styles.badge, isActive && styles.badgeActive]}>
                <Text style={[styles.badgeText, isActive && styles.badgeTextActive]}>
                  ADMIN
                </Text>
              </View>
            )}
          </TouchableOpacity>
        )
      })}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container:       { gap: 8, paddingHorizontal: 16, paddingVertical: 10 },
  chip:            { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1.5, borderColor: '#E5E7EB', backgroundColor: '#fff' },
  chipActive:      { backgroundColor: '#005da7', borderColor: '#005da7' },
  chipText:        { fontSize: 13, fontWeight: '600', color: '#374151' },
  chipTextActive:  { color: '#fff' },
  badge:           { backgroundColor: '#EFF6FF', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
  badgeActive:     { backgroundColor: 'rgba(255,255,255,0.25)' },
  badgeText:       { fontSize: 9, fontWeight: '800', color: '#005da7', letterSpacing: 0.5 },
  badgeTextActive: { color: '#fff' },
})