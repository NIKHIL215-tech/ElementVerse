import { useEffect, useMemo, useState } from 'react'
import type { ElementRecord } from '@/types/element'
import { useAppStore } from '@/store/useAppStore'

type QuizMode = 'flashcard' | 'placement' | 'trend'

interface BaseQuestion {
  prompt: string
  options: string[]
  answer: string
}

const MODE_META: Record<QuizMode, { label: string; description: string }> = {
  flashcard: { label: 'Flashcard',  description: 'Symbol → Element name' },
  placement: { label: 'Placement',  description: 'Locate element on the table' },
  trend:     { label: 'Trend',      description: 'Compare periodic properties' },
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}
function shuffled<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5)
}

export function QuizEngine({ elements }: { elements: ElementRecord[] }) {
  const buildQuizQuestion = useAppStore((s) => s.buildQuizQuestion)
  const source = useMemo(() => elements.map((el) => ({ symbol: el.symbol, name: el.name })), [elements])

  const [mode, setMode]       = useState<QuizMode>('flashcard')
  const [question, setQuestion] = useState<BaseQuestion | null>(null)
  const [chosen, setChosen]   = useState<string | null>(null)
  const [streak, setStreak]   = useState(0)

  const makeQuestion = (nextMode: QuizMode): BaseQuestion | null => {
    if (!elements.length) return null

    if (nextMode === 'flashcard') {
      const q = buildQuizQuestion(source)
      if (!q) return null
      return { prompt: `Which element has the symbol  ${q.symbol} ?`, options: q.options, answer: q.name }
    }

    if (nextMode === 'placement') {
      const candidate = pickRandom(elements)
      const answer = `Period ${candidate.period}, Group ${candidate.group ?? 'f-block'}`
      const wrong = shuffled(
        elements
          .filter((el) => el.symbol !== candidate.symbol)
          .map((el) => `Period ${el.period}, Group ${el.group ?? 'f-block'}`)
      )
        .filter((v, i, a) => a.indexOf(v) === i)
        .slice(0, 3)
      return { prompt: `Where is  ${candidate.name} (${candidate.symbol})  on the periodic table?`, options: shuffled([answer, ...wrong]), answer }
    }

    const candidates = shuffled(elements.filter((el) => typeof el.electronegativity === 'number')).slice(0, 4)
    if (candidates.length < 4) return null
    const highest = candidates.reduce((best, cur) =>
      (cur.electronegativity ?? 0) > (best.electronegativity ?? 0) ? cur : best)
    return {
      prompt: 'Which of these has the  highest electronegativity ?',
      options: shuffled(candidates.map((el) => el.name)),
      answer: highest.name,
    }
  }

  const next = (nextMode = mode) => {
    setQuestion(makeQuestion(nextMode))
    setChosen(null)
  }

  useEffect(() => { next(mode) }, [mode, elements]) // eslint-disable-line react-hooks/exhaustive-deps

  const handleAnswer = (choice: string) => {
    if (chosen) return
    setChosen(choice)
    if (choice === question?.answer) setStreak((s) => s + 1)
    else setStreak(0)
  }

  if (!question) return <p className="text-slate-500">Not enough data to generate a quiz.</p>

  const correct = chosen === question.answer
  const wrong   = chosen !== null && !correct

  // Render prompt — bold the italic-delimited segments (wrapped in double spaces)
  const renderPrompt = (text: string) => {
    const parts = text.split(/  (.+?)  /)
    return parts.map((part, i) =>
      i % 2 === 1
        ? <span key={i} className="font-bold text-white">{part}</span>
        : <span key={i}>{part}</span>
    )
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5">

      {/* Mode tabs */}
      <div className="flex gap-1 rounded-2xl border border-slate-800 bg-slate-900/40 p-1.5">
        {(Object.entries(MODE_META) as [QuizMode, typeof MODE_META[QuizMode]][]).map(([key, { label, description }]) => (
          <button
            key={key}
            onClick={() => setMode(key)}
            className={`flex flex-1 flex-col items-center rounded-xl px-3 py-2.5 text-center transition ${
              mode === key
                ? 'bg-slate-800 text-white'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <span className="text-xs font-semibold">{label}</span>
            <span className="mt-0.5 text-[10px] text-slate-600">{description}</span>
          </button>
        ))}
      </div>

      {/* Streak */}
      {streak > 0 && (
        <div className="flex items-center justify-center gap-2 text-sm text-amber-400">
          <span>🔥</span>
          <span className="font-semibold">{streak} in a row</span>
        </div>
      )}

      {/* Question card */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-600">
          {MODE_META[mode].label}
        </p>
        <p className="mt-3 text-lg leading-relaxed text-slate-300">
          {renderPrompt(question.prompt)}
        </p>
      </div>

      {/* Answer options */}
      <div className="grid gap-2 sm:grid-cols-2">
        {question.options.map((option) => {
          const isChosen  = chosen === option
          const isCorrect = option === question.answer
          let cls = 'rounded-xl border px-4 py-3 text-left text-sm font-medium transition w-full'

          if (!chosen) {
            cls += ' border-slate-800 bg-slate-900/40 text-slate-300 hover:border-slate-600 hover:bg-slate-800/60 hover:text-white'
          } else if (isCorrect) {
            cls += ' border-emerald-500/50 bg-emerald-500/10 text-emerald-300'
          } else if (isChosen && !isCorrect) {
            cls += ' border-red-500/50 bg-red-500/10 text-red-300'
          } else {
            cls += ' border-slate-800 bg-slate-900/40 text-slate-600 opacity-50'
          }

          return (
            <button key={option} className={cls} onClick={() => handleAnswer(option)} disabled={!!chosen}>
              <span className="flex items-center justify-between gap-2">
                {option}
                {chosen && isCorrect && <span className="text-emerald-400">✓</span>}
                {isChosen && !isCorrect && <span className="text-red-400">✗</span>}
              </span>
            </button>
          )
        })}
      </div>

      {/* Result + next */}
      {chosen && (
        <div className={`flex items-center justify-between rounded-xl border px-4 py-3 ${
          correct ? 'border-emerald-500/30 bg-emerald-500/8' : 'border-red-500/30 bg-red-500/8'
        }`}>
          <span className={`text-sm font-medium ${correct ? 'text-emerald-300' : 'text-red-300'}`}>
            {correct ? 'Correct!' : `Not quite — the answer is ${question.answer}`}
          </span>
          <button
            onClick={() => next()}
            className="rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-4 py-1.5 text-sm font-medium text-cyan-300 transition hover:bg-cyan-500/20"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  )
}
