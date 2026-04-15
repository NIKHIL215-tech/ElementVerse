import { forwardRef, useState, useRef } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { useAppStore } from '@/store/useAppStore'
import type { ElementRecord } from '@/types/element'
import { categoryColor, categoryLabel } from '@/utils/periodic'
import { formatValue } from '@/utils/format'

interface ElementCellProps {
  element: ElementRecord
  heatValue: number | null
  isSelected: boolean
  dimmed?: boolean
  onKeyDown?: (e: React.KeyboardEvent<HTMLDivElement>) => void
}

interface TooltipPos {
  top: number
  left: number
  below: boolean
  rightAlign: boolean
}

function ElementTooltip({ element, pos }: { element: ElementRecord; pos: TooltipPos }) {
  const color = categoryColor[element.category]

  const style: React.CSSProperties = {
    position: 'fixed',
    zIndex: 9999,
    width: 200,
    ...(pos.below
      ? { top: pos.top }
      : { bottom: window.innerHeight - pos.top }),
    ...(pos.rightAlign
      ? { right: window.innerWidth - pos.left }
      : { left: pos.left }),
  }

  return createPortal(
    <div
      style={style}
      className="pointer-events-none rounded-xl border border-slate-700/80 bg-slate-900 p-3.5 shadow-2xl shadow-black/80"
    >
      {/* Top accent */}
      <div className="mb-3 h-px w-full rounded" style={{ background: `linear-gradient(to right, ${color}, transparent)` }} />

      {/* Name + number */}
      <div className="mb-3 flex items-baseline gap-2">
        <span className="text-sm font-bold text-white">{element.name}</span>
        <span className="font-mono text-[10px] text-slate-500">#{element.number}</span>
      </div>

      {/* Stats */}
      <div className="space-y-1.5">
        {[
          { label: 'Mass', value: formatValue(element.mass, 4) ? `${formatValue(element.mass, 4)} u` : '—' },
          { label: 'Electronegativity', value: element.electronegativity ?? '—' },
          { label: 'Ionisation E.', value: element.ionizationEnergy ? `${element.ionizationEnergy} eV` : '—' },
          { label: 'Phase', value: element.phase },
          { label: 'Block', value: `${element.block.toUpperCase()}-block` },
        ].map(({ label, value }) => (
          <div key={label} className="flex justify-between gap-3">
            <span className="text-[10px] text-slate-500">{label}</span>
            <span className="text-right font-mono text-[10px] capitalize text-slate-300">{String(value)}</span>
          </div>
        ))}
      </div>

      {/* Category */}
      <div
        className="mt-3 rounded-md px-2 py-0.5 text-center text-[9px] font-semibold uppercase tracking-wider"
        style={{ background: `${color}20`, color }}
      >
        {categoryLabel[element.category]}
      </div>
    </div>,
    document.body,
  )
}

export const ElementCell = forwardRef<HTMLDivElement, ElementCellProps>(
  ({ element, heatValue, isSelected, dimmed, onKeyDown }, ref) => {
    const toggleCompare = useAppStore((s) => s.toggleCompare)
    const [tooltipPos, setTooltipPos] = useState<TooltipPos | null>(null)
    const cellRef = useRef<HTMLDivElement | null>(null)
    const color = categoryColor[element.category]

    const handleMouseEnter = () => {
      const el = cellRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const TOOLTIP_H = 210
      const TOOLTIP_W = 200
      const GAP = 8

      const below = rect.top < TOOLTIP_H + GAP
      const rightAlign = rect.right > window.innerWidth - TOOLTIP_W

      setTooltipPos({
        top:        below ? rect.bottom + GAP : rect.top - GAP,
        left:       rightAlign ? rect.right : rect.left,
        below,
        rightAlign,
      })
    }

    const handleMouseLeave = () => setTooltipPos(null)

    const bgColor = heatValue === null
      ? `${color}1e`
      : `hsl(${210 - heatValue * 210} 85% 45% / 0.4)`

    return (
      <div
        ref={(node) => {
          cellRef.current = node
          if (typeof ref === 'function') ref(node)
          else if (ref) ref.current = node
        }}
        tabIndex={-1}
        onKeyDown={onKeyDown}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={`element-float-glow group relative rounded-lg border p-1 text-xs focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
          isSelected
            ? 'border-cyan-400/70 ring-2 ring-cyan-400/40'
            : ''
        } ${dimmed ? 'opacity-20' : ''}`}
        style={{
          backgroundColor: bgColor,
          animationDelay: `-${(element.number * 0.09) % 3}s, -${(element.number * 0.13) % 7}s`,
        }}
      >
        {/* Compare button */}
        <button
          className="absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded text-[10px] text-slate-600 opacity-0 transition hover:text-white group-hover:opacity-100"
          onClick={(e) => { e.preventDefault(); toggleCompare(element.symbol) }}
          title="Toggle compare"
        >
          +
        </button>

        <Link to={`/element/${element.symbol}`} className="block">
          <p className="text-[9px] text-slate-500">{element.number}</p>
          <p
            className="text-[15px] font-bold leading-none tracking-tight"
            style={{ color: heatValue === null ? color : undefined }}
          >
            {element.symbol}
          </p>
          <p className="mt-0.5 truncate text-[8px] text-slate-400">{element.name}</p>
        </Link>

        {tooltipPos && <ElementTooltip element={element} pos={tooltipPos} />}
      </div>
    )
  },
)

ElementCell.displayName = 'ElementCell'
