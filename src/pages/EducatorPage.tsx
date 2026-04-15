import { EducatorTools } from '@/components/Educator/EducatorTools'
import type { ElementRecord } from '@/types/element'

export function EducatorPage({ elements }: { elements: ElementRecord[] }) {
  return (
    <div className="space-y-6">
      {/* Hero header */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40 px-6 py-7">
        <div
          className="pointer-events-none absolute -left-12 -top-12 h-48 w-48 rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, #818cf8 0%, transparent 70%)' }}
        />
        <div className="relative">
          <div className="flex items-center gap-3">
            <h1 className="text-4xl font-bold tracking-tight text-white">Educator</h1>
            <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-indigo-400">
              Classroom Tools
            </span>
          </div>
          <p className="mt-1.5 text-sm text-slate-400">
            Generate class codes, print student worksheets, and download element flash cards.
          </p>
        </div>
      </div>

      <EducatorTools elements={elements} />
    </div>
  )
}
