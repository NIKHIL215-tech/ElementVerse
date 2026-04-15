import { Link } from 'react-router-dom'
import { PeriodicTable } from '@/components/PeriodicTable/PeriodicTable'
import { CommandPalette } from '@/components/Search/CommandPalette'
import type { ElementRecord } from '@/types/element'

export function HomePage({ elements }: { elements: ElementRecord[] }) {
  return (
    <div className="space-y-6">

      {/* ── HERO HEADER ── */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40 px-6 py-7">
        {/* Subtle background glow */}
        <div
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #06b6d4 0%, transparent 70%)' }}
        />

        <div className="relative flex flex-wrap items-center justify-between gap-4">
          {/* Title block */}
          <div>
            <div className="flex items-baseline gap-3">
              <h1 className="text-4xl font-bold tracking-tight text-white">ElementaVerse</h1>
              <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-cyan-400">
                v1.0
              </span>
            </div>
            <p className="mt-1.5 text-sm text-slate-400">
              Interactive periodic table — explore all 118 elements with 3D models, trend charts, and live data.
            </p>

            {/* Stat pills */}
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                { label: '118 Elements' },
                { label: '3D Bohr Models' },
                { label: 'Live PubChem Data' },
                { label: 'Trend Explorer' },
                { label: 'Quizzes' },
              ].map(({ label }) => (
                <span
                  key={label}
                  className="rounded-full border border-slate-700 bg-slate-800/60 px-3 py-1 text-[11px] font-medium text-slate-400"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <CommandPalette elements={elements} />
            <Link
              to="/compare"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/60 px-4 py-2 text-sm font-medium text-slate-300 transition hover:border-slate-500 hover:text-white"
            >
              Compare
            </Link>
            <Link
              to="/trends"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/60 px-4 py-2 text-sm font-medium text-slate-300 transition hover:border-slate-500 hover:text-white"
            >
              Trends
            </Link>
            <Link
              to="/quiz"
              className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-300 transition hover:bg-cyan-500/20 hover:text-cyan-200"
            >
              Quiz
            </Link>
          </div>
        </div>
      </div>

      {/* ── PERIODIC TABLE ── */}
      <PeriodicTable elements={elements} />

    </div>
  )
}
