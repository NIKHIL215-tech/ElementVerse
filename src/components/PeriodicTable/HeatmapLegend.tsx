import type { HeatmapProperty } from '@/types/element'
import { heatmapProperties } from '@/utils/periodic'

interface HeatmapLegendProps {
  property: HeatmapProperty
}

export function HeatmapLegend({ property }: HeatmapLegendProps) {
  const meta = heatmapProperties.find((p) => p.key === property)
  if (!meta) return null

  const max =
    meta.key === 'electronegativity' ? 4.0
    : meta.key === 'atomicRadius'    ? 300
    : meta.key === 'ionizationEnergy'? 25
    : meta.key === 'electronAffinity'? 3.6
    : meta.key === 'meltingPoint'    ? 3900
    : meta.key === 'boilingPoint'    ? 5900
    : meta.key === 'density'         ? 23
    : 1000

  return (
    <div className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-1.5">
      <span className="text-[10px] font-medium uppercase tracking-wider text-slate-500">
        {meta.label}
      </span>
      <div className="flex items-center gap-1.5">
        <span className="text-[10px] text-slate-600">0</span>
        <div className="h-1.5 w-28 rounded-full bg-gradient-to-r from-blue-700 via-cyan-500 to-amber-400" />
        <span className="text-[10px] text-slate-600">{max.toLocaleString()} {meta.unit}</span>
      </div>
    </div>
  )
}
