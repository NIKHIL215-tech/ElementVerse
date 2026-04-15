import type { ReactNode } from 'react'
import type { ElementRecord } from '@/types/element'
import { formatValue } from '@/utils/format'
import { categoryColor } from '@/utils/periodic'

function PropRow({ label, value, mono }: { label: string; value: string | ReactNode; mono?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-slate-800/50 py-2.5 last:border-0">
      <span className="shrink-0 text-xs text-slate-500">{label}</span>
      <span className={`text-right text-sm font-medium text-slate-200 ${mono ? 'font-mono' : ''}`}>
        {value}
      </span>
    </div>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-3">
      <p className="mb-0.5 text-[10px] font-semibold uppercase tracking-widest text-slate-600">{title}</p>
      {children}
    </div>
  )
}

export function PropertiesTable({ element }: { element: ElementRecord }) {
  const color = categoryColor[element.category]

  return (
    <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-900/40 p-5">

      <div className="flex items-center gap-2">
        <div className="h-3 w-1 rounded-full" style={{ backgroundColor: color }} />
        <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-400">Properties</h3>
      </div>

      {/* Electron config */}
      <div className="rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-3">
        <p className="text-[10px] font-medium uppercase tracking-wider text-slate-600">Electron Configuration</p>
        <p className="mt-1 font-mono text-sm text-slate-200">{element.electronConfig || '—'}</p>
      </div>

      {/* Oxidation states */}
      {element.oxidationStates.length > 0 && (
        <div className="rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-3">
          <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-slate-600">Oxidation States</p>
          <div className="flex flex-wrap gap-1.5">
            {element.oxidationStates.map((os) => (
              <span
                key={os}
                className="rounded-md px-2.5 py-0.5 text-xs font-semibold"
                style={{ background: `${color}20`, color, border: `1px solid ${color}40` }}
              >
                {os > 0 ? `+${os}` : os}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Two-column property sections */}
      <div className="grid gap-3 sm:grid-cols-2">
        <Section title="Physical">
          <PropRow label="Phase at STP"  value={<span className="capitalize">{element.phase}</span>} />
          <PropRow label="Density"       value={element.density != null ? `${element.density} g/cm³` : '—'} mono />
          <PropRow label="Melting Point" value={element.meltingPoint != null ? `${element.meltingPoint} K` : '—'} mono />
          <PropRow label="Boiling Point" value={element.boilingPoint != null ? `${element.boilingPoint} K` : '—'} mono />
        </Section>

        <Section title="Electronic">
          <PropRow label="Electronegativity" value={formatValue(element.electronegativity)} mono />
          <PropRow label="Atomic Radius"      value={element.atomicRadius != null ? `${element.atomicRadius} pm` : '—'} mono />
          <PropRow label="Ionisation E₁"      value={element.ionizationEnergy != null ? `${element.ionizationEnergy} eV` : '—'} mono />
          <PropRow label="Electron Affinity"  value={element.electronAffinity != null ? `${element.electronAffinity} eV` : '—'} mono />
        </Section>
      </div>

      <Section title="Nuclear & Abundance">
        <div className="grid grid-cols-2 gap-x-6">
          <PropRow label="Atomic Number"     value={String(element.number)} mono />
          <PropRow label="Atomic Mass"       value={element.mass != null ? `${element.mass.toFixed(4)} u` : '—'} mono />
          <PropRow label="Crustal Abundance" value={element.crustalAbundance != null ? `${element.crustalAbundance} ppm` : 'Synthetic'} mono />
          <PropRow label="CAS Number"        value={element.cas || '—'} mono />
        </div>
      </Section>

      {/* Collapsible citations */}
      <details className="pt-1">
        <summary className="cursor-pointer select-none text-[10px] font-medium uppercase tracking-wider text-slate-700 hover:text-slate-400">
          Data Sources ▸
        </summary>
        <div className="mt-2 space-y-1 pl-1">
          {[
            { label: 'PubChem Periodic Table', url: 'https://pubchem.ncbi.nlm.nih.gov/periodic-table/' },
            { label: 'IUPAC Periodic Table', url: 'https://iupac.org/what-we-do/periodic-table-of-elements/' },
            { label: 'RSC Periodic Table', url: 'https://www.rsc.org/periodic-table' },
            { label: 'NIST Atomic Spectra', url: 'https://physics.nist.gov/PhysRefData/ASD/lines_form.html' },
          ].map((src) => (
            <a key={src.label} href={src.url} target="_blank" rel="noreferrer"
              className="block text-[11px] text-slate-700 transition hover:text-cyan-400">
              ↗ {src.label}
            </a>
          ))}
        </div>
      </details>
    </div>
  )
}
