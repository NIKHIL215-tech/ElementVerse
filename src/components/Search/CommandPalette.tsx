import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Modal } from '@/components/UI/Modal'
import type { ElementRecord } from '@/types/element'
import { categoryColor } from '@/utils/periodic'

export function CommandPalette({ elements }: { elements: ElementRecord[] }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setOpen((v) => !v)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return elements.slice(0, 18)
    return elements
      .filter((el) => [el.name, el.symbol, String(el.number)].some((token) => token.toLowerCase().includes(q)))
      .slice(0, 18)
  }, [elements, query])

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2.5 rounded-xl border border-slate-700 bg-slate-800/60 px-4 py-2 text-sm font-medium text-slate-400 transition hover:border-slate-500 hover:text-slate-200"
      >
        <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        Search elements
        <span className="ml-1 rounded border border-slate-600 bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] text-slate-500">
          Ctrl K
        </span>
      </button>

      <Modal open={open} onClose={() => { setOpen(false); setQuery('') }} title="Find an element">
        {/* Search input */}
        <div className="relative mb-3">
          <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Symbol, name, or atomic number…"
            className="w-full rounded-xl border border-slate-700 bg-slate-950 py-2.5 pl-9 pr-4 text-sm text-slate-200 placeholder-slate-600 outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30"
          />
        </div>

        {/* Results */}
        <div className="max-h-80 overflow-auto">
          {filtered.length === 0 && (
            <p className="py-6 text-center text-xs text-slate-600">No elements match "{query}"</p>
          )}
          {filtered.map((el) => {
            const color = categoryColor[el.category]
            return (
              <Link
                key={el.symbol}
                to={`/element/${el.symbol}`}
                onClick={() => { setOpen(false); setQuery('') }}
                className="group flex items-center gap-3 rounded-lg px-2 py-2.5 transition hover:bg-slate-800/60"
              >
                {/* Mini tile */}
                <div
                  className="flex h-9 w-9 shrink-0 flex-col items-center justify-center rounded-md border text-center"
                  style={{ borderColor: `${color}60`, background: `${color}18` }}
                >
                  <span className="text-[8px] text-slate-500">{el.number}</span>
                  <span className="text-sm font-bold leading-none" style={{ color }}>{el.symbol}</span>
                </div>

                {/* Name + category */}
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-slate-200 group-hover:text-white">{el.name}</p>
                  <p className="text-[10px] capitalize text-slate-600">{el.category.replace(/-/g, ' ')}</p>
                </div>

                {/* Mass */}
                <span className="shrink-0 font-mono text-xs text-slate-600">
                  {el.mass?.toFixed(3) ?? '?'} u
                </span>
              </Link>
            )
          })}
        </div>

        {/* Footer hint */}
        <div className="mt-2 border-t border-slate-800 pt-2 text-center">
          <span className="text-[10px] text-slate-700">Press Esc to close</span>
        </div>
      </Modal>
    </>
  )
}
