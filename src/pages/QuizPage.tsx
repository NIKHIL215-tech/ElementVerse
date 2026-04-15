import { QuizEngine } from '@/components/Quiz/QuizEngine'
import type { ElementRecord } from '@/types/element'

export function QuizPage({ elements }: { elements: ElementRecord[] }) {
  return (
    <div className="space-y-6">
      {/* Hero header */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40 px-6 py-7">
        <div
          className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #f59e0b 0%, transparent 70%)' }}
        />
        <div className="relative">
          <h1 className="text-4xl font-bold tracking-tight text-white">Quiz</h1>
          <p className="mt-1.5 text-sm text-slate-400">
            Test your knowledge of element symbols, positions, and properties.
          </p>
        </div>
      </div>

      <QuizEngine elements={elements} />
    </div>
  )
}
