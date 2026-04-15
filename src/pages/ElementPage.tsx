import { lazy, Suspense } from 'react'
import { Link, useParams } from 'react-router-dom'
import type { ElementRecord } from '@/types/element'
import { PropertiesTable } from '@/components/ElementPage/PropertiesTable'
import { CompoundsPanel } from '@/components/ElementPage/CompoundsPanel'
import { HazardsPanel } from '@/components/ElementPage/HazardsPanel'
import { categoryColor, categoryLabel } from '@/utils/periodic'

const BohrModel = lazy(() =>
  import('@/components/ThreeD/BohrModel').then((m) => ({ default: m.BohrModel })),
)

interface ElementPageProps {
  elements: ElementRecord[]
  bySymbol: Map<string, ElementRecord>
}

export function ElementPage({ elements, bySymbol }: ElementPageProps) {
  const { symbol = '' } = useParams()
  const element =
    bySymbol.get(symbol) ??
    bySymbol.get(symbol.charAt(0).toUpperCase() + symbol.slice(1).toLowerCase()) ??
    elements.find((el) => el.symbol.toLowerCase() === symbol.toLowerCase())

  if (!element) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
        <p className="text-4xl font-bold text-slate-600">{symbol}</p>
        <p className="text-slate-400">Element not found.</p>
        <Link to="/" className="rounded-lg bg-cyan-500/20 px-4 py-2 text-sm text-cyan-300 hover:bg-cyan-500/30">
          ← Back to table
        </Link>
      </div>
    )
  }

  const color = categoryColor[element.category]

  return (
    <div className="space-y-0">
      {/* ── HERO BANNER ── */}
      <div
        className="relative overflow-hidden rounded-2xl border border-slate-800"
        style={{ background: `linear-gradient(135deg, ${color}18 0%, #0f172a 55%, #0f172a 100%)` }}
      >
        {/* Giant watermark symbol */}
        <span
          className="pointer-events-none absolute -right-4 -top-8 select-none font-bold leading-none"
          style={{ fontSize: '14rem', color: `${color}09`, fontFamily: 'monospace' }}
        >
          {element.symbol}
        </span>

        {/* Top accent bar */}
        <div className="h-0.5 w-full" style={{ background: `linear-gradient(to right, ${color}, transparent)` }} />

        <div className="relative flex flex-wrap items-center gap-6 p-6 sm:p-8">
          {/* Element tile */}
          <div
            className="flex h-28 w-28 shrink-0 flex-col items-center justify-center gap-0.5 rounded-2xl border-2 text-center shadow-lg"
            style={{
              borderColor: `${color}80`,
              background: `radial-gradient(circle at 30% 30%, ${color}25, ${color}08)`,
            }}
          >
            <span className="text-xs font-medium text-slate-400">{element.number}</span>
            <span className="text-4xl font-bold leading-none tracking-tight" style={{ color }}>
              {element.symbol}
            </span>
            <span className="text-[11px] text-slate-400">{element.mass?.toFixed(3) ?? '?'}</span>
          </div>

          {/* Name + badges + summary */}
          <div className="flex-1 space-y-3">
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-white">{element.name}</h1>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span
                  className="rounded-full px-3 py-1 text-xs font-semibold"
                  style={{ background: `${color}25`, color, border: `1px solid ${color}50` }}
                >
                  {categoryLabel[element.category]}
                </span>
                <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-slate-300">
                  Period {element.period}
                </span>
                {element.group && (
                  <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-slate-300">
                    Group {element.group}
                  </span>
                )}
                <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-slate-300">
                  {element.block.toUpperCase()}-block
                </span>
                <span
                  className="rounded-full px-3 py-1 text-xs font-medium capitalize"
                  style={{ background: `${color}15`, color: `${color}cc` }}
                >
                  {element.phase} at STP
                </span>
              </div>
            </div>
            {element.summary && (
              <p className="max-w-2xl text-sm leading-relaxed text-slate-400">{element.summary}</p>
            )}
          </div>
        </div>
      </div>

      {/* ── MAIN CONTENT ── */}
      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
        {/* LEFT — 3D model */}
        <div className="space-y-5">
          <Suspense
            fallback={
              <div className="h-80 w-full animate-pulse rounded-2xl border border-slate-800 bg-slate-900/50" />
            }
          >
            <BohrModel element={element} />
          </Suspense>

          {/* Quick-stat chips */}
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'Atomic Mass', value: element.mass ? `${element.mass.toFixed(4)} u` : '—' },
              { label: 'Electronegativity', value: element.electronegativity != null ? String(element.electronegativity) : '—' },
              { label: 'Ionisation Energy', value: element.ionizationEnergy != null ? `${element.ionizationEnergy} eV` : '—' },
              { label: 'Atomic Radius', value: element.atomicRadius != null ? `${element.atomicRadius} pm` : '—' },
              { label: 'Density', value: element.density != null ? `${element.density} g/cm³` : '—' },
              { label: 'Crustal Abundance', value: element.crustalAbundance != null ? `${element.crustalAbundance} ppm` : 'Synthetic' },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="rounded-xl border border-slate-800 bg-slate-900/60 px-3 py-3"
              >
                <p className="text-[10px] font-medium uppercase tracking-wider text-slate-500">{label}</p>
                <p className="mt-0.5 font-mono text-sm font-semibold text-slate-100">{value}</p>
              </div>
            ))}
          </div>

          {/* Uses */}
          {element.uses.length > 0 && (
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">Common Uses</h3>
              <div className="flex flex-wrap gap-2">
                {element.uses.map((use) => (
                  <span
                    key={use}
                    className="rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1 text-xs text-slate-300"
                  >
                    {use}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* RIGHT — Properties + panels */}
        <div className="space-y-5">
          <PropertiesTable element={element} />

          <div className="grid gap-5 sm:grid-cols-2">
            <CompoundsPanel element={element} />
            <HazardsPanel element={element} />
          </div>
        </div>
      </div>

      {/* ── HISTORY ── */}
      {(element.discoveryYear || element.discoverer || element.etymology) && (
        <div className="mt-5 rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-500">
            History &amp; Etymology
          </h3>
          <div className="grid gap-4 sm:grid-cols-3">
            {element.discoveryYear && (
              <div>
                <p className="text-[10px] font-medium uppercase tracking-wider text-slate-600">Year Discovered</p>
                <p className="mt-1 text-2xl font-bold text-white">{element.discoveryYear}</p>
              </div>
            )}
            {element.discoverer && (
              <div>
                <p className="text-[10px] font-medium uppercase tracking-wider text-slate-600">Discoverer</p>
                <p className="mt-1 text-sm font-medium text-slate-200">{element.discoverer}</p>
              </div>
            )}
            {element.etymology && (
              <div className={element.discoveryYear && element.discoverer ? 'sm:col-span-1' : 'sm:col-span-2'}>
                <p className="text-[10px] font-medium uppercase tracking-wider text-slate-600">Etymology</p>
                <p className="mt-1 text-sm text-slate-300">{element.etymology}</p>
              </div>
            )}
          </div>
          {element.cas && (
            <div className="mt-4 border-t border-slate-800 pt-3">
              <span className="text-[10px] font-medium uppercase tracking-wider text-slate-600">CAS Registry — </span>
              <span className="font-mono text-xs text-slate-400">{element.cas}</span>
            </div>
          )}
        </div>
      )}

      {/* ── BACK LINK ── */}
      <div className="mt-6 pb-2">
        <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-slate-500 transition hover:text-cyan-400">
          <span>←</span> Back to periodic table
        </Link>
      </div>
    </div>
  )
}
