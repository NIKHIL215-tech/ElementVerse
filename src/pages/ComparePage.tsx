import { ComparePanel } from '@/components/Compare/ComparePanel'
import type { ElementRecord } from '@/types/element'

export function ComparePage({ elements }: { elements: ElementRecord[] }) {
  return (
    <div className="space-y-6">
      {/* Hero header */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40 px-6 py-7">
        <div
          className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, #f472b6 0%, transparent 70%)' }}
        />
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #22d3ee 0%, transparent 70%)' }}
        />
        <div className="relative">
          <h1 className="text-4xl font-bold tracking-tight text-white">Compare</h1>
          <p className="mt-1.5 text-sm text-slate-400">
            Select up to four elements to compare properties side-by-side with radar and bar charts.
          </p>
          <p className="mt-3 text-[11px] text-slate-600">
            Tip — use the <span className="text-slate-500">+</span> button on any element cell in the periodic table, or search below.
          </p>
        </div>
      </div>

      <ComparePanel elements={elements} />
    </div>
  )
}
