import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../providers/AuthContext'

export function useOnlineMembers(familyId: string | null) {
  const { profile } = useAuth()
  const [onlineIds, setOnlineIds] = useState<string[]>([])

  useEffect(() => {
    if (!familyId || !profile?.id) return

    const channel = supabase.channel(`presence:${familyId}`, {
      config: { presence: { key: profile.id } }
    })

    channel
      .on('presence', { event: 'sync' }, () => {
        // Pega todos os utilizadores presentes no canal
        const state = channel.presenceState()
        const ids = Object.keys(state)
        setOnlineIds(ids)
      })
      .on('presence', { event: 'join' }, ({ key }) => {
        setOnlineIds(prev => [...new Set([...prev, key])])
      })
      .on('presence', { event: 'leave' }, ({ key }) => {
        setOnlineIds(prev => prev.filter(id => id !== key))
      })
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          // Anuncia a própria presença
          await channel.track({
            user_id:  profile.id,
            name:     profile.name,
            online_at: new Date().toISOString()
          })
        }
      })

    return () => { supabase.removeChannel(channel) }
  }, [familyId, profile?.id])

  return { onlineIds }
}