import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 text-center">
      {/* Big element-style tile */}
      <div className="flex h-32 w-32 flex-col items-center justify-center gap-1 rounded-2xl border-2 border-slate-700 bg-slate-900/60">
        <span className="text-xs text-slate-600">??</span>
        <span className="text-5xl font-bold leading-none tracking-tight text-slate-500">?</span>
        <span className="text-[11px] text-slate-700">Unknown</span>
      </div>

      <div className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tight text-white">404</h1>
        <p className="text-slate-500">This element doesn't exist in our universe.</p>
      </div>

      <Link
        to="/"
        className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-5 py-2.5 text-sm font-medium text-cyan-300 transition hover:bg-cyan-500/20"
      >
        ← Back to the periodic table
      </Link>
    </div>
  )
}
