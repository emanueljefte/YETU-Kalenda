import { ActivityIndicator, Image, Text, View } from 'react-native'

export default function Loading() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F0F4F8', gap: 16 }}>
      <View style={{ width: 120, height: 120, borderRadius: 20, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <Image
          source={require('@/assets/images/android-icon-monochrome.png')}
          style={{ width: 90, height: 90 }}
          resizeMode="contain"
        />
      </View>
      <ActivityIndicator size="large" color="#005da7" />
      <Text style={{ color: '#94A3B8', fontSize: 14 }}>A carregar...</Text>
    </View>
  )
}