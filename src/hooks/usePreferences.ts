import { useAppStore } from '@/store/useAppStore'

export function usePreferences() {
  const darkMode = useAppStore((s) => s.darkMode)
  const setDarkMode = useAppStore((s) => s.setDarkMode)

  return { darkMode, setDarkMode }
}
