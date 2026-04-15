import type { ElementRecord } from '@/types/element'
import { usePubChem } from '@/hooks/usePubChem'

export function CompoundsPanel({ element }: { element: ElementRecord }) {
  const { data, isLoading } = usePubChem(element.symbol)

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-400">Compounds</h3>
        <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cyan-400">
          PubChem
        </span>
      </div>

      {/* Loading skeleton */}
      {isLoading && (
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-9 animate-pulse rounded-lg bg-slate-800/60" />
          ))}
        </div>
      )}

      {/* Empty state */}
      {!isLoading && !data?.compounds.length && (
        <div className="flex items-center justify-center py-6">
          <p className="text-xs text-slate-600">No compounds returned.</p>
        </div>
      )}

      {/* Compound list */}
      {!isLoading && data?.compounds.length ? (
        <ul className="space-y-0.5">
          {data.compounds.map((compound) => (
            <li key={compound.cid}>
              <a
                href={`https://pubchem.ncbi.nlm.nih.gov/compound/${compound.cid}`}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-lg border border-transparent px-3 py-2 transition hover:border-slate-700 hover:bg-slate-800/60"
              >
                <span className="truncate font-mono text-xs text-slate-300 group-hover:text-white">
                  {compound.title}
                </span>
                <span className="ml-2 shrink-0 text-[10px] text-slate-600 transition group-hover:text-cyan-400">↗</span>
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
