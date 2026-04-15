import { useState } from 'react'
import { TrendExplorer } from '@/components/TrendExplorer/TrendExplorer'
import type { ElementRecord, HeatmapProperty } from '@/types/element'

export function TrendsPage({ elements }: { elements: ElementRecord[] }) {
  const [property, setProperty] = useState<HeatmapProperty>('electronegativity')

  return (
    <div className="space-y-6">
      {/* Hero header */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40 px-6 py-7">
        <div
          className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, #a3e635 0%, transparent 70%)' }}
        />
        <div className="relative">
          <h1 className="text-4xl font-bold tracking-tight text-white">Trend Explorer</h1>
          <p className="mt-1.5 text-sm text-slate-400">
            Visualise how physical and chemical properties change across all 118 elements.
          </p>
        </div>
      </div>

      <TrendExplorer elements={elements} property={property} onPropertyChange={setProperty} />
    </div>
  )
}
