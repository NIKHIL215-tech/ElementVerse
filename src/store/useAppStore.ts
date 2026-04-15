import { create } from 'zustand'
import type { HeatmapProperty } from '@/types/element'

interface QuizQuestion {
  symbol: string
  name: string
  options: string[]
}

interface AppState {
  heatmap: HeatmapProperty | null
  compareSymbols: string[]
  darkMode: boolean
  setHeatmap: (property: HeatmapProperty | null) => void
  toggleCompare: (symbol: string) => void
  setDarkMode: (value: boolean) => void
  buildQuizQuestion: (all: Array<{ symbol: string; name: string }>) => QuizQuestion | null
}

export const useAppStore = create<AppState>((set, get) => ({
  heatmap: null,
  compareSymbols: [],
  darkMode: true,
  setHeatmap: (property) => set({ heatmap: property }),
  toggleCompare: (symbol) => {
    const current = get().compareSymbols
    if (current.includes(symbol)) {
      set({ compareSymbols: current.filter((item) => item !== symbol) })
      return
    }
    if (current.length >= 4) {
      set({ compareSymbols: [...current.slice(1), symbol] })
      return
    }
    set({ compareSymbols: [...current, symbol] })
  },
  setDarkMode: (value) => set({ darkMode: value }),
  buildQuizQuestion: (all) => {
    if (all.length < 4) return null
    const answer = all[Math.floor(Math.random() * all.length)]
    const wrong = [...all]
      .filter((el) => el.symbol !== answer.symbol)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map((el) => el.name)
    const options = [answer.name, ...wrong].sort(() => Math.random() - 0.5)
    return { symbol: answer.symbol, name: answer.name, options }
  },
}))
