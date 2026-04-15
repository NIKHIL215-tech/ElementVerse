import { useMemo, useState } from 'react'
import type { ElementRecord } from '@/types/element'
import { useAppStore } from '@/store/useAppStore'
import { Button } from '@/components/UI/Button'
import { formatValue } from '@/utils/format'
import { categoryColor } from '@/utils/periodic'

const metrics: Array<{ key: keyof ElementRecord; label: string }> = [
  { key: 'electronegativity', label: 'Electronegativity' },
  { key: 'atomicRadius',      label: 'Atomic Radius' },
  { key: 'ionizationEnergy',  label: 'Ionization Energy' },
  { key: 'density',           label: 'Density' },
  { key: 'boilingPoint',      label: 'Boiling Point' },
]

const palette = ['#22d3ee', '#f472b6', '#a3e635', '#f59e0b']

const TABLE_ROWS: Array<{ key: keyof ElementRecord; label: string; unit?: string }> = [
  { key: 'name',             label: 'Name' },
  { key: 'mass',             label: 'Atomic Mass',       unit: 'u' },
  { key: 'electronegativity',label: 'Electronegativity' },
  { key: 'atomicRadius',     label: 'Atomic Radius',     unit: 'pm' },
  { key: 'ionizationEnergy', label: 'Ionization Energy', unit: 'eV' },
  { key: 'density',          label: 'Density',           unit: 'g/cm³' },
  { key: 'meltingPoint',     label: 'Melting Point',     unit: 'K' },
  { key: 'boilingPoint',     label: 'Boiling Point',     unit: 'K' },
]

function SearchPicker({
  elements,
  compareSymbols,
  toggleCompare,
  slotsLeft,
}: {
  elements: ElementRecord[]
  compareSymbols: string[]
  toggleCompare: (sym: string) => void
  slotsLeft: number
}) {
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    if (!search.trim()) return []
    const q = search.toLowerCase()
    return elements
      .filter((el) => !compareSymbols.includes(el.symbol))
      .filter((el) => el.name.toLowerCase().includes(q) || el.symbol.toLowerCase().includes(q))
      .slice(0, 8)
  }, [elements, compareSymbols, search])

  return (
    <div className="relative">
      <div className="relative">
        <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          placeholder={slotsLeft < 4
            ? `Add element… (${slotsLeft} slot${slotsLeft !== 1 ? 's' : ''} left)`
            : 'Search an element to compare…'}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-xl border border-slate-700 bg-slate-900 py-2.5 pl-9 pr-4 text-sm text-slate-200 placeholder-slate-600 outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30"
        />
      </div>
      {filtered.length > 0 && (
        <ul className="absolute z-20 mt-1 w-full overflow-hidden rounded-xl border border-slate-700 bg-slate-900 shadow-2xl shadow-black/50">
          {filtered.map((el) => {
            const color = categoryColor[el.category]
            return (
              <li key={el.symbol}>
                <button
                  onClick={() => { toggleCompare(el.symbol); setSearch('') }}
                  className="flex w-full items-center gap-3 px-3 py-2.5 text-left transition hover:bg-slate-800/60"
                >
                  <div
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border text-sm font-bold"
                    style={{ borderColor: `${color}50`, background: `${color}18`, color }}
                  >
                    {el.symbol}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-200">{el.name}</p>
                    <p className="text-[10px] capitalize text-slate-600">{el.category.replace(/-/g, ' ')}</p>
                  </div>
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export function ComparePanel({ elements }: { elements: ElementRecord[] }) {
  const compareSymbols = useAppStore((s) => s.compareSymbols)
  const toggleCompare  = useAppStore((s) => s.toggleCompare)

  const selected = elements.filter((el) => compareSymbols.includes(el.symbol))

  const ranges = useMemo(() => {
    return new Map(
      metrics.map((metric) => {
        const values = elements.map((el) => el[metric.key]).filter((v): v is number => typeof v === 'number')
        const min = values.length ? Math.min(...values) : 0
        const max = values.length ? Math.max(...values) : 1
        return [metric.key, { min, max: max === min ? min + 1 : max }]
      }),
    )
  }, [elements])

  const radarSize = 300
  const center = radarSize / 2
  const radarR  = 108

  return (
    <div className="space-y-5">
      {/* Search picker — always visible */}
      {selected.length < 4 && (
        <SearchPicker
          elements={elements}
          compareSymbols={compareSymbols}
          toggleCompare={toggleCompare}
          slotsLeft={4 - selected.length}
        />
      )}

      {/* Empty state */}
      {selected.length === 0 && (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/40 py-16 text-center">
          <div className="flex gap-2">
            {palette.map((c) => (
              <div key={c} className="h-10 w-10 rounded-lg border border-slate-700 bg-slate-800/60" style={{ borderColor: `${c}30` }} />
            ))}
          </div>
          <p className="text-sm text-slate-500">Search above or use the + button on element cells</p>
        </div>
      )}

      {selected.length > 0 && (
        <>
          {/* Element header chips */}
          <div className="flex flex-wrap gap-2">
            {selected.map((el, idx) => {
              const color = categoryColor[el.category]
              return (
                <div
                  key={el.symbol}
                  className="flex items-center gap-2.5 rounded-xl border px-3 py-2"
                  style={{ borderColor: `${palette[idx]}30`, background: `${palette[idx]}0e` }}
                >
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: palette[idx] }} />
                  <span className="font-mono text-sm font-bold" style={{ color }}>{el.symbol}</span>
                  <span className="text-xs text-slate-400">{el.name}</span>
                  <button
                    onClick={() => toggleCompare(el.symbol)}
                    className="ml-1 rounded text-slate-600 transition hover:text-red-400"
                    title="Remove"
                  >
                    ✕
                  </button>
                </div>
              )
            })}
          </div>

          {/* Comparison table */}
          <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/40">
            <table className="w-full min-w-[480px] text-sm">
              <thead>
                <tr className="border-b border-slate-800">
                  <th className="px-4 py-3 text-left text-[10px] font-semibold uppercase tracking-widest text-slate-600">
                    Property
                  </th>
                  {selected.map((el, idx) => (
                    <th key={el.symbol} className="px-4 py-3 text-left">
                      <span className="font-bold" style={{ color: palette[idx] }}>{el.symbol}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {TABLE_ROWS.map((row, rowIdx) => (
                  <tr
                    key={row.key}
                    className={`border-b border-slate-800/50 ${rowIdx % 2 === 0 ? '' : 'bg-slate-900/30'}`}
                  >
                    <td className="px-4 py-2.5 text-xs text-slate-500">{row.label}</td>
                    {selected.map((el) => {
                      const raw = el[row.key]
                      const display = raw == null ? '—'
                        : typeof raw === 'number' ? `${formatValue(raw)}${row.unit ? ' ' + row.unit : ''}`
                        : String(raw)
                      return (
                        <td key={`${row.key}-${el.symbol}`} className="px-4 py-2.5 font-mono text-xs text-slate-200">
                          {display}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Charts */}
          <div className="grid gap-5 lg:grid-cols-2">
            {/* Radar */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-widest text-slate-500">Radar Comparison</p>
              <svg viewBox={`0 0 ${radarSize} ${radarSize}`} className="mx-auto max-w-[300px]">
                {[0.25, 0.5, 0.75, 1].map((r) => (
                  <circle key={r} cx={center} cy={center} r={radarR * r}
                    fill="none" stroke="#1e293b" strokeWidth={r === 1 ? 1.5 : 1} />
                ))}
                {metrics.map((metric, i) => {
                  const angle = (Math.PI * 2 * i) / metrics.length - Math.PI / 2
                  const x = center + Math.cos(angle) * (radarR + 22)
                  const y = center + Math.sin(angle) * (radarR + 22)
                  return (
                    <g key={metric.key}>
                      <line x1={center} y1={center}
                        x2={center + Math.cos(angle) * radarR}
                        y2={center + Math.sin(angle) * radarR}
                        stroke="#1e293b" />
                      <text x={x} y={y} fill="#475569" textAnchor="middle" dominantBaseline="middle" fontSize="9">
                        {metric.label}
                      </text>
                    </g>
                  )
                })}
                {selected.map((el, elIdx) => {
                  const pts = metrics.map((metric, i) => {
                    const range = ranges.get(metric.key)
                    const raw = el[metric.key]
                    const norm = typeof raw === 'number' && range
                      ? (raw - range.min) / (range.max - range.min) : 0
                    const angle = (Math.PI * 2 * i) / metrics.length - Math.PI / 2
                    return `${center + Math.cos(angle) * radarR * norm},${center + Math.sin(angle) * radarR * norm}`
                  })
                  return (
                    <polygon key={el.symbol} points={pts.join(' ')}
                      fill={palette[elIdx]} fillOpacity="0.14"
                      stroke={palette[elIdx]} strokeWidth="2" strokeLinejoin="round" />
                  )
                })}
              </svg>
              <div className="mt-3 flex flex-wrap justify-center gap-3">
                {selected.map((el, idx) => (
                  <span key={el.symbol} className="flex items-center gap-1.5 text-xs text-slate-400">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: palette[idx] }} />
                    {el.symbol} — {el.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Bar chart */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-widest text-slate-500">Ionization Energy (eV)</p>
              <div className="space-y-4">
                {selected.map((el, idx) => {
                  const range = ranges.get('ionizationEnergy')
                  const value = typeof el.ionizationEnergy === 'number' ? el.ionizationEnergy : 0
                  const pct = range ? ((value - range.min) / (range.max - range.min)) * 100 : 0
                  return (
                    <div key={el.symbol}>
                      <div className="mb-1.5 flex items-baseline justify-between">
                        <span className="text-xs font-medium text-slate-300">
                          <span className="font-bold" style={{ color: palette[idx] }}>{el.symbol}</span>
                          {' '}— {el.name}
                        </span>
                        <span className="font-mono text-xs text-slate-500">
                          {el.ionizationEnergy != null ? `${el.ionizationEnergy} eV` : '—'}
                        </span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                        <div
                          className="h-2 rounded-full transition-all duration-500"
                          style={{ width: `${Math.max(2, pct)}%`, backgroundColor: palette[idx] }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Secondary bar: Electronegativity */}
              <p className="mb-4 mt-6 text-[10px] font-semibold uppercase tracking-widest text-slate-500">Electronegativity (Pauling)</p>
              <div className="space-y-4">
                {selected.map((el, idx) => {
                  const range = ranges.get('electronegativity')
                  const value = typeof el.electronegativity === 'number' ? el.electronegativity : 0
                  const pct = range ? ((value - range.min) / (range.max - range.min)) * 100 : 0
                  return (
                    <div key={el.symbol}>
                      <div className="mb-1.5 flex items-baseline justify-between">
                        <span className="text-xs font-medium" style={{ color: palette[idx] }}>{el.symbol}</span>
                        <span className="font-mono text-xs text-slate-500">
                          {el.electronegativity ?? '—'}
                        </span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-slate-800">
                        <div
                          className="h-1.5 rounded-full transition-all duration-500"
                          style={{ width: `${Math.max(2, pct)}%`, backgroundColor: palette[idx], opacity: 0.7 }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Clear all */}
          <div className="flex justify-end">
            <Button tone="muted" size="sm" onClick={() => selected.forEach((el) => toggleCompare(el.symbol))}>
              Clear all
            </Button>
          </div>
        </>
      )}
    </div>
  )
}
