const today = new Date()
export const formatEventDate = (iso: string) => {
    const d = new Date(iso)
    const todayStr = today.toISOString().split('T')[0]
    const eventStr = iso.split('T')[0]

    if (eventStr === todayStr) return 'Hoje'

    const tomorrow = new Date(today)
    tomorrow.setDate(today.getDate() + 1)
    if (eventStr === tomorrow.toISOString().split('T')[0]) return 'Amanhã'

    return d.toLocaleDateString('pt-AO', { day: '2-digit', month: 'short' })
}

export const formatEventTime = (iso: string) =>
    new Date(iso).toLocaleTimeString('pt-AO', { hour: '2-digit', minute: '2-digit' })

export const greetings = () => {
    const hour = today.getHours()
    if (hour < 12) return 'Bom dia'
    if (hour < 18) return 'Boa tarde'
    return 'Boa noite'
}

export const formatDueDate = (iso: string) => {
      const d   = new Date(iso)
      const now = new Date()
      const diff = Math.ceil((d.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
      if (diff < 0)  return `Venceu há ${Math.abs(diff)}d`
      if (diff === 0) return 'Vence hoje'
      if (diff === 1) return 'Vence amanhã'
      return d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })
}

export const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString('pt-BR', {
      weekday: 'long', day: '2-digit', month: 'long', year: 'numeric'
})

export const formatChatDate = (iso: string) => {
    const date  = new Date(iso)
    const today = new Date()
    const yesterday = new Date()
    yesterday.setDate(today.getDate() - 1)

    if (date.toDateString() === today.toDateString())     return 'Hoje'
    if (date.toDateString() === yesterday.toDateString()) return 'Ontem'
    return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })
  }