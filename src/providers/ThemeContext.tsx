import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { useAuth } from './AuthContext'

type Theme = {
  primary:       string
  primaryLight:  string
  primaryDark:   string
  primaryAlpha:  string  // primary com 20% opacidade
  onPrimary:     string  // texto sobre primary
}

type ThemeContextType = {
  theme:        Theme
  setFamilyColor: (color: string | null) => void
}

// ── Cor padrão do app — laranja ──────────────────────────────
const DEFAULT_COLOR = '#F97316'

// ── Gera o tema completo a partir de uma cor hex ─────────────
const buildTheme = (hex: string): Theme => {
  return {
    primary:      hex,
    primaryLight: hex + '20',  // 20% opacidade
    primaryDark:  darken(hex, 15),
    primaryAlpha: hex + '40',  // 25% opacidade
    onPrimary:    '#ffffff',
  }
}

// ── Escurece uma cor hex ─────────────────────────────────────
const darken = (hex: string, percent: number): string => {
  const num    = parseInt(hex.replace('#', ''), 16)
  const r      = Math.max(0, (num >> 16) - Math.round(2.55 * percent))
  const g      = Math.max(0, ((num >> 8) & 0xff) - Math.round(2.55 * percent))
  const b      = Math.max(0, (num & 0xff) - Math.round(2.55 * percent))
  return '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('')
}

const ThemeContext = createContext<ThemeContextType>({
  theme:          buildTheme(DEFAULT_COLOR),
  setFamilyColor: () => {}
})

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { families, familyId } = useAuth()
  const [familyColor, setFamilyColor] = useState<string | null>(null)

  // Atualiza a cor quando a família ativa muda
  useEffect(() => {
    if (!familyId || !families.length) {
      setFamilyColor(null)
      return
    }

    const activeFamily = families.find(f => f.id === familyId)
    setFamilyColor((activeFamily as any)?.color ?? null)
  }, [familyId, families])

  const theme = useMemo(() =>
    buildTheme(familyColor ?? DEFAULT_COLOR),
    [familyColor]
  )

  return (
    <ThemeContext.Provider value={{ theme, setFamilyColor }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)