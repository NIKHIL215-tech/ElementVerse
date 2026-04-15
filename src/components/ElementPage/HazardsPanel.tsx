import type { ElementRecord } from '@/types/element'
import { usePubChem } from '@/hooks/usePubChem'

export function HazardsPanel({ element }: { element: ElementRecord }) {
  const { data } = usePubChem(element.symbol)

  const hazards = data?.hazards?.length
    ? data.hazards
    : element.hazards.length
      ? element.hazards
      : ['Always check official SDS and your local lab safety rules.']

  return (
    <div className="rounded-2xl border border-amber-500/20 bg-slate-900/40 p-5">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-400">Safety</h3>
        <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-400">
          ⚠ Hazards
        </span>
      </div>

      {/* Hazard list */}
      <ul className="space-y-2">
        {hazards.map((hazard) => (
          <li key={hazard} className="flex gap-2.5">
            <span className="mt-0.5 shrink-0 text-[10px] text-amber-500/70">▸</span>
            <span className="text-xs leading-relaxed text-slate-400">{hazard}</span>
          </li>
        ))}
      </ul>

      {/* Footer note */}
      <p className="mt-4 border-t border-slate-800 pt-3 text-[10px] text-slate-600">
        Always consult official SDS before handling. Lab rules apply.
      </p>
    </div>
  )
}
