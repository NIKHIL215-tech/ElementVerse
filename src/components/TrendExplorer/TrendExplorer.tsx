import { extent, line, scaleLinear } from 'd3'
import { useMemo, useState } from 'react'
import type { ElementRecord, HeatmapProperty } from '@/types/element'
import { heatmapProperties } from '@/utils/periodic'

interface TrendExplorerProps {
  elements: ElementRecord[]
  property: HeatmapProperty
  onPropertyChange: (property: HeatmapProperty) => void
}

const PERIOD_ENDS    = [2, 10, 18, 36, 54, 86]
const PERIOD_STARTS  = [1, 3, 11, 19, 37, 55, 87]
const PERIOD_NUMBERS = ['1', '2', '3', '4', '5', '6', '7']

type ViewMode = 'all' | 'period' | 'group'

export function TrendExplorer({ elements, property, onPropertyChange }: TrendExplorerProps) {
  const meta = heatmapProperties.find((p) => p.key === property)
  const [view, setView]                   = useState<ViewMode>('all')
  const [selectedPeriod, setSelectedPeriod] = useState(2)
  const [selectedGroup,  setSelectedGroup]  = useState(1)
  const [hoveredSymbol,  setHoveredSymbol]  = useState<string | null>(null)

  const allPoints = useMemo(() =>
    elements
      .map((el) => ({ x: el.number, y: el[property], symbol: el.symbol, period: el.period, group: el.group }))
      .filter((p): p is { x: number; y: number; symbol: string; period: number; group: number | null } => p.y !== null)
      .sort((a, b) => a.x - b.x),
    [elements, property],
  )

  const points = useMemo(() => {
    if (view === 'period') return allPoints.filter((p) => p.period === selectedPeriod)
    if (view === 'group')  return allPoints.filter((p) => p.group === selectedGroup)
    return allPoints
  }, [allPoints, view, selectedPeriod, selectedGroup])

  const width  = 820
  const height = 300
  const margin = { top: 36, right: 24, bottom: 56, left: 60 }

  const xDomain: [number, number] = view === 'all' ? [1, 118] : [
    Math.min(...points.map((p) => p.x)) - 0.5,
    Math.max(...points.map((p) => p.x)) + 0.5,
  ]
  const xScale = scaleLinear().domain(xDomain).range([margin.left, width - margin.right])

  const yExtent = extent(points, (d) => d.y) as [number, number]
  const yPad    = (yExtent[1] - yExtent[0]) * 0.1 || 1
  const yScale  = scaleLinear()
    .domain([yExtent[0] - yPad, yExtent[1] + yPad])
    .nice()
    .range([height - margin.bottom, margin.top])

  const pathD = line<{ x: number; y: number }>()
    .x((d) => xScale(d.x))
    .y((d) => yScale(d.y))(points) ?? ''

  const yTicks = yScale.ticks(6)
  const xTicks = xScale.ticks(10)

  const hoveredPoint = hoveredSymbol ? points.find((p) => p.symbol === hoveredSymbol) : null

  return (
    <section className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/40 p-5">

      {/* ── Controls ── */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Property selector */}
        <select
          className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm font-medium text-slate-300 outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30"
          value={property}
          onChange={(e) => onPropertyChange(e.target.value as HeatmapProperty)}
        >
          {heatmapProperties.map((m) => (
            <option key={m.key} value={m.key}>{m.label}</option>
          ))}
        </select>

        {/* View mode tabs */}
        <div className="flex gap-0.5 rounded-lg border border-slate-800 bg-slate-900/60 p-0.5">
          {(['all', 'period', 'group'] as ViewMode[]).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium capitalize transition ${
                view === v
                  ? 'bg-slate-700 text-slate-100'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {v === 'all' ? 'All' : v}
            </button>
          ))}
        </div>

        {/* Period / group sub-selects */}
        {view === 'period' && (
          <select
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-300 outline-none focus:border-cyan-500/50"
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(Number(e.target.value))}
          >
            {[1,2,3,4,5,6,7].map((p) => <option key={p} value={p}>Period {p}</option>)}
          </select>
        )}
        {view === 'group' && (
          <select
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-300 outline-none focus:border-cyan-500/50"
            value={selectedGroup}
            onChange={(e) => setSelectedGroup(Number(e.target.value))}
          >
            {Array.from({ length: 18 }, (_, i) => i + 1).map((g) => (
              <option key={g} value={g}>Group {g}</option>
            ))}
          </select>
        )}

        {/* Hovered value readout */}
        {hoveredPoint && (
          <div className="ml-auto rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs">
            <span className="font-bold text-cyan-300">{hoveredPoint.symbol}</span>
            <span className="ml-1.5 text-slate-500">Z={hoveredPoint.x}</span>
            <span className="mx-2 text-slate-700">·</span>
            <span className="text-slate-300">
              {hoveredPoint.y.toLocaleString(undefined, { maximumFractionDigits: 4 })}
              {meta?.unit ? ` ${meta.unit}` : ''}
            </span>
          </div>
        )}
      </div>

      {/* ── Chart ── */}
      <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/60">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full min-w-[520px]">

          {/* Y grid + labels */}
          {yTicks.map((tick) => (
            <g key={`y-${tick}`}>
              <line
                x1={margin.left} y1={yScale(tick)}
                x2={width - margin.right} y2={yScale(tick)}
                stroke="#1e293b" strokeWidth="1"
              />
              <text
                x={margin.left - 8} y={yScale(tick)}
                fill="#475569" textAnchor="end" dominantBaseline="middle" fontSize="10"
              >
                {tick.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </text>
            </g>
          ))}

          {/* X ticks */}
          {xTicks.map((tick) => (
            <g key={`x-${tick}`}>
              <line
                x1={xScale(tick)} y1={height - margin.bottom}
                x2={xScale(tick)} y2={height - margin.bottom + 5}
                stroke="#334155" strokeWidth="1"
              />
              <text
                x={xScale(tick)} y={height - margin.bottom + 16}
                fill="#475569" textAnchor="middle" fontSize="10"
              >
                {tick}
              </text>
            </g>
          ))}

          {/* Period boundary lines */}
          {view === 'all' && PERIOD_ENDS.map((z, i) => {
            const x    = xScale(z)
            const midX = xScale((PERIOD_STARTS[i] + z) / 2)
            return (
              <g key={`period-${z}`}>
                <line x1={x} y1={margin.top} x2={x} y2={height - margin.bottom}
                  stroke="#1e293b" strokeDasharray="3,3" />
                <text x={midX} y={margin.top - 10} fill="#334155" textAnchor="middle" fontSize="9">
                  P{PERIOD_NUMBERS[i]}
                </text>
              </g>
            )
          })}
          {view === 'all' && (
            <text x={xScale((87 + 118) / 2)} y={margin.top - 10}
              fill="#334155" textAnchor="middle" fontSize="9">P7</text>
          )}

          {/* Axes */}
          <line x1={margin.left} y1={height - margin.bottom}
            x2={width - margin.right} y2={height - margin.bottom}
            stroke="#334155" strokeWidth="1" />
          <line x1={margin.left} y1={margin.top}
            x2={margin.left} y2={height - margin.bottom}
            stroke="#334155" strokeWidth="1" />

          {/* Area fill */}
          {points.length > 1 && (
            <path
              d={`${pathD} L${xScale(points[points.length - 1].x)},${height - margin.bottom} L${xScale(points[0].x)},${height - margin.bottom} Z`}
              fill="#22d3ee"
              fillOpacity="0.04"
            />
          )}

          {/* Trend line */}
          <path d={pathD} fill="none" stroke="#22d3ee" strokeWidth="2" strokeLinejoin="round" />

          {/* Data dots */}
          {points.map((p) => {
            const hov = hoveredSymbol === p.symbol
            return (
              <g key={`${p.symbol}-${p.x}`}>
                <circle
                  cx={xScale(p.x)} cy={yScale(p.y)}
                  r={hov ? 6 : 3}
                  fill={hov ? '#22d3ee' : '#f472b6'}
                  opacity={hov ? 1 : 0.7}
                  style={{ cursor: 'pointer' }}
                  onMouseEnter={() => setHoveredSymbol(p.symbol)}
                  onMouseLeave={() => setHoveredSymbol(null)}
                />
                {hov && (
                  <text
                    x={xScale(p.x) + 8} y={yScale(p.y) - 4}
                    fill="#22d3ee" fontSize="11" fontWeight="700"
                  >
                    {p.symbol}
                  </text>
                )}
              </g>
            )
          })}

          {/* Axis labels */}
          <text
            x={(margin.left + width - margin.right) / 2} y={height - 8}
            fill="#64748b" textAnchor="middle" fontSize="11"
          >
            Atomic Number (Z)
          </text>
          {meta && (
            <text
              x={14} y={(margin.top + height - margin.bottom) / 2}
              fill="#64748b" textAnchor="middle" fontSize="11"
              transform={`rotate(-90, 14, ${(margin.top + height - margin.bottom) / 2})`}
            >
              {meta.label} ({meta.unit})
            </text>
          )}
        </svg>
      </div>

      {/* Footer: point count */}
      <p className="text-right text-[10px] text-slate-700">
        {points.length} data point{points.length !== 1 ? 's' : ''} · hover a dot to inspect
      </p>
    </section>
  )
}
