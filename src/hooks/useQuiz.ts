import { useAppStore } from '@/store/useAppStore'

export function useQuiz() {
  const buildQuizQuestion = useAppStore((s) => s.buildQuizQuestion)
  return { buildQuizQuestion }
}
