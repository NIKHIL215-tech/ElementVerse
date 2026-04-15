import { useMemo, useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppStore } from '@/store/useAppStore'
import type { ElementCategory, ElementRecord, HeatmapProperty } from '@/types/element'
import { categoryColor, categoryLabel, heatmapProperties } from '@/utils/periodic'
import { ElementCell } from './ElementCell'
import { HeatmapLegend } from './HeatmapLegend'

interface PeriodicTableProps {
  elements: ElementRecord[]
}

function normalize(elements: ElementRecord[], property: HeatmapProperty) {
  const values = elements.map((el) => el[property]).filter((v): v is number => v !== null)
  if (!values.length) return new Map<string, number>()
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = Math.max(max - min, 1)
  return new Map(elements.map((el) => [el.symbol, el[property] === null ? null : (el[property]! - min) / span]))
}

export function PeriodicTable({ elements }: PeriodicTableProps) {
  const navigate = useNavigate()
  const heatmap = useAppStore((s) => s.heatmap)
  const setHeatmap = useAppStore((s) => s.setHeatmap)
  const compareSymbols = useAppStore((s) => s.compareSymbols)
  const [highlightCategory, setHighlightCategory] = useState<ElementCategory | null>(null)
  const [focusedSymbol, setFocusedSymbol] = useState<string | null>(null)
  const cellRefs = useRef<Map<string, HTMLDivElement>>(new Map())

  const byPeriodGroup = useMemo(() => {
    const map = new Map<string, ElementRecord>()
    elements.forEach((el) => {
      if (el.group !== null) map.set(`${el.period}-${el.group}`, el)
    })
    return map
  }, [elements])

  const sortedElements = useMemo(() => {
    return [...elements].sort((a, b) => (a.number ?? 0) - (b.number ?? 0))
  }, [elements])

  useEffect(() => {
    if (focusedSymbol) {
      cellRefs.current.get(focusedSymbol)?.focus()
    }
  }, [focusedSymbol])

  const handleKeyDown = (e: React.KeyboardEvent, element: ElementRecord) => {
    if (!element.group || !element.period) return
    const currentIdx = sortedElements.findIndex((el) => el.symbol === element.symbol)
    if (currentIdx === -1) return

    let newIdx = currentIdx
    if (e.key === 'ArrowRight') newIdx = Math.min(currentIdx + 1, sortedElements.length - 1)
    else if (e.key === 'ArrowLeft') newIdx = Math.max(currentIdx - 1, 0)
    else if (e.key === 'ArrowDown') newIdx = Math.min(currentIdx + 18, sortedElements.length - 1)
    else if (e.key === 'ArrowUp') newIdx = Math.max(currentIdx - 18, 0)
    else if (e.key === 'Enter') { navigate(`/element/${element.symbol}`); return }
    else return

    e.preventDefault()
    setFocusedSymbol(sortedElements[newIdx].symbol)
  }

  const lanthanides = elements.filter((el) => el.category === 'lanthanide')
  const actinides = elements.filter((el) => el.category === 'actinide')
  const heatValues = useMemo(() => (heatmap ? normalize(elements, heatmap) : new Map<string, number | null>()), [elements, heatmap])

  return (
    <section className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/40 p-5">

      {/* ── Controls bar ── */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Heatmap selector */}
        <div className="flex items-center gap-2.5">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-600">View</span>
          <select
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300 outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30"
            value={heatmap ?? ''}
            onChange={(e) => setHeatmap((e.target.value || null) as HeatmapProperty | null)}
          >
            <option value="">Category colours</option>
            {heatmapProperties.map((p) => (
              <option key={p.key} value={p.key}>{p.label}</option>
            ))}
          </select>
        </div>
        {heatmap && <HeatmapLegend property={heatmap} />}
      </div>

      {/* ── Category filter pills ── */}
      <div className="flex flex-wrap gap-1.5">
        <button
          onClick={() => setHighlightCategory(null)}
          className={`rounded-lg px-3 py-1 text-[11px] font-semibold transition ${
            highlightCategory === null
              ? 'bg-cyan-500/20 text-cyan-300 ring-1 ring-cyan-500/40'
              : 'bg-slate-800/60 text-slate-500 hover:text-slate-300'
          }`}
        >
          All
        </button>
        {(Object.keys(categoryLabel) as ElementCategory[]).map((cat) => (
          <button
            key={cat}
            onClick={() => setHighlightCategory(highlightCategory === cat ? null : cat)}
            className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-medium transition ${
              highlightCategory === cat
                ? 'ring-1 ring-white/30'
                : 'hover:bg-slate-800/60'
            }`}
            style={{
              backgroundColor: highlightCategory === cat ? `${categoryColor[cat]}30` : `${categoryColor[cat]}14`,
            }}
          >
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: categoryColor[cat] }} />
            <span className="text-slate-300">{categoryLabel[cat]}</span>
          </button>
        ))}
      </div>

      <div className="overflow-x-auto pb-2">
        <div className="grid min-w-[1080px] grid-cols-[repeat(18,minmax(0,1fr))] gap-1">
          {Array.from({ length: 7 }).flatMap((_, rowIdx) =>
            Array.from({ length: 18 }).map((__, colIdx) => {
              const el = byPeriodGroup.get(`${rowIdx + 1}-${colIdx + 1}`)
              if (!el) {
                const isFBlock = (rowIdx === 5 && colIdx === 2) || (rowIdx === 6 && colIdx === 2)
                if (isFBlock) {
                  const label = rowIdx === 5 ? '57-71' : '89-103'
                  return (
                    <div
                      key={`${rowIdx}-${colIdx}`}
                      className="flex h-16 items-center justify-center rounded-md border border-slate-700 bg-slate-900/50 text-xs text-slate-500"
                    >
                      {label}
                    </div>
                  )
                }
                return <div key={`${rowIdx}-${colIdx}`} className="h-16" />
              }
              return (
                <ElementCell
                  key={el.symbol}
                  element={el}
                  heatValue={(heatValues.get(el.symbol) ?? null) as number | null}
                  isSelected={compareSymbols.includes(el.symbol)}
                  dimmed={highlightCategory !== null && el.category !== highlightCategory}
                  onKeyDown={(e) => handleKeyDown(e, el)}
                />
              )
            }),
          )}
        </div>
      </div>

      {/* ── F-block rows ── */}
      <div className="space-y-2 rounded-xl border border-slate-800/60 bg-slate-950/30 p-3">
        <div>
          <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-widest text-slate-600">Lanthanides · 57–71</p>
          <div className="grid grid-cols-15 gap-1">
            {lanthanides.map((el) => (
              <ElementCell
                key={el.symbol}
                element={el}
                heatValue={(heatValues.get(el.symbol) ?? null) as number | null}
                isSelected={compareSymbols.includes(el.symbol)}
                dimmed={highlightCategory !== null && el.category !== highlightCategory}
                onKeyDown={(e) => handleKeyDown(e, el)}
              />
            ))}
          </div>
        </div>
        <div className="border-t border-slate-800/60 pt-2">
          <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-widest text-slate-600">Actinides · 89–103</p>
          <div className="grid grid-cols-15 gap-1">
            {actinides.map((el) => (
              <ElementCell
                key={el.symbol}
                element={el}
                heatValue={(heatValues.get(el.symbol) ?? null) as number | null}
                isSelected={compareSymbols.includes(el.symbol)}
                dimmed={highlightCategory !== null && el.category !== highlightCategory}
                onKeyDown={(e) => handleKeyDown(e, el)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Keyboard hint */}
      <p className="text-right text-[10px] text-slate-700">
        Click a cell to open · Arrow keys to navigate · + to compare
      </p>

    </section>
  )
}
