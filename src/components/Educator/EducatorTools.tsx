import { useEffect, useMemo, useState } from 'react'
import type { ElementRecord } from '@/types/element'
import { Button } from '@/components/UI/Button'
import { categoryColor } from '@/utils/periodic'

const CLASS_CODE_KEY = 'elementaverse-class-code'

function generateCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  return Array.from({ length: 6 })
    .map(() => chars[Math.floor(Math.random() * chars.length)])
    .join('')
}

export function EducatorTools({ elements }: { elements: ElementRecord[] }) {
  const [classCode, setClassCode]       = useState('')
  const [showWorksheet, setShowWorksheet] = useState(false)
  const [copied, setCopied]             = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem(CLASS_CODE_KEY)
    if (saved) setClassCode(saved)
  }, [])

  const refreshCode = () => {
    const next = generateCode()
    setClassCode(next)
    localStorage.setItem(CLASS_CODE_KEY, next)
  }

  const copyCode = () => {
    if (!classCode) return
    navigator.clipboard.writeText(classCode).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    })
  }

  const printWorksheet = () => window.print()

  const cards = useMemo(() => elements, [elements])

  return (
    <div className="space-y-5">

      {/* ── Class code ── */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
        <p className="mb-4 text-[10px] font-semibold uppercase tracking-widest text-slate-500">Class Code</p>

        <div className="flex flex-wrap items-center gap-4">
          {/* Code display */}
          <div className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-950 px-5 py-3">
            {classCode
              ? classCode.split('').map((ch, i) => (
                  <span key={i} className="font-mono text-3xl font-bold tracking-widest text-cyan-300">{ch}</span>
                ))
              : <span className="font-mono text-3xl font-bold tracking-widest text-slate-700">— — — — — —</span>
            }
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-2">
            <Button onClick={refreshCode} tone="primary">
              {classCode ? 'Regenerate' : 'Generate Code'}
            </Button>
            {classCode && (
              <Button onClick={copyCode} tone="muted">
                {copied ? 'Copied!' : 'Copy'}
              </Button>
            )}
          </div>
        </div>

        <p className="mt-3 text-[11px] text-slate-700">
          Local stub — code is stored in this browser only. Share it with students for in-class coordination.
        </p>
      </div>

      {/* ── Worksheet / print tools ── */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
        <p className="mb-4 text-[10px] font-semibold uppercase tracking-widest text-slate-500">Print Tools</p>
        <div className="flex flex-wrap gap-2">
          <Button onClick={printWorksheet} tone="muted">Print Element Cards</Button>
          <Button onClick={() => setShowWorksheet(!showWorksheet)} tone="muted">
            {showWorksheet ? 'Hide Blank Table' : 'Show Blank Table'}
          </Button>
        </div>

        {showWorksheet && (
          <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950 p-4">
            <p className="mb-3 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
              Blank Periodic Table Worksheet
            </p>
            <div className="grid gap-0.5" style={{ gridTemplateColumns: 'repeat(18, minmax(0, 1fr))' }}>
              {Array.from({ length: 126 }).map((_, i) => {
                const row = Math.floor(i / 18)
                const col = i % 18
                const isSpacer =
                  (row === 0 && col >= 1 && col <= 15) ||
                  (row === 1 && col >= 2 && col <= 11)
                if (isSpacer) return <div key={i} />
                return (
                  <div
                    key={i}
                    className="worksheet-cell flex aspect-square items-center justify-center rounded-sm border border-slate-800 bg-slate-900/30"
                  />
                )
              })}
            </div>
          </div>
        )}
      </div>

      {/* ── Element flash cards ── */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">Element Flash Cards</p>
          <span className="rounded-full border border-slate-700 bg-slate-800/60 px-2.5 py-0.5 text-[10px] text-slate-500">
            {cards.length} elements
          </span>
        </div>

        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 print-card-grid">
          {cards.map((el) => {
            const color = categoryColor[el.category]
            return (
              <article
                key={el.symbol}
                className="print-card group rounded-xl border border-slate-800 bg-slate-900/60 p-3 transition hover:border-slate-700"
              >
                <div className="mb-2 h-0.5 rounded" style={{ background: `linear-gradient(to right, ${color}, transparent)` }} />
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[10px] text-slate-600">#{el.number}</p>
                    <p className="text-2xl font-bold leading-none tracking-tight" style={{ color }}>
                      {el.symbol}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-slate-300">{el.name}</p>
                  </div>
                  <div className="text-right text-[10px] text-slate-600 space-y-0.5">
                    <p>{el.mass?.toFixed(3) ?? 'N/A'} u</p>
                    <p className="capitalize">{el.phase}</p>
                    <p>{el.block.toUpperCase()}-block</p>
                  </div>
                </div>
                <p className="mt-2 truncate text-[9px] text-slate-700">{el.electronConfig || '—'}</p>
              </article>
            )
          })}
        </div>
      </div>

    </div>
  )
}
