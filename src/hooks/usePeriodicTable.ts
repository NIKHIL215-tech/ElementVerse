import { useQuery } from '@tanstack/react-query'
import { seedBySymbol, seedElements } from '@/data/elements'
import type { ElementRecord } from '@/types/element'

const PERIODIC_ENDPOINT = 'https://pubchem.ncbi.nlm.nih.gov/rest/pug/periodictable/JSON'

function toNumber(value: unknown): number | null {
  if (typeof value === 'number') return value
  if (typeof value === 'string' && value.trim()) {
    const parsed = Number(value)
    return Number.isNaN(parsed) ? null : parsed
  }
  return null
}

function mapPhase(value: unknown): ElementRecord['phase'] {
  const phase = String(value ?? '').toLowerCase()
  if (phase === 'solid' || phase === 'liquid' || phase === 'gas') return phase
  return 'unknown'
}

function parseOxidationStates(str: string): number[] {
  if (!str) return []
  return str.split(',').map((s) => parseInt(s.trim(), 10)).filter((n) => !Number.isNaN(n))
}

export function usePeriodicTable() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['periodic-table'],
    queryFn: async () => {
      try {
        const response = await fetch(PERIODIC_ENDPOINT)
        if (!response.ok) throw new Error('Failed to fetch periodic table')
        const json = (await response.json()) as { Table?: { Columns?: string[]; Row?: Array<Record<string, string | number>> } }
        if (!json.Table?.Row) return null

        return json.Table.Row.map((row) => {
          const symbol = String(row.Symbol ?? '')
          const seed = seedBySymbol.get(symbol)
          if (!seed) return null
          return {
            ...seed,
            mass: toNumber(row.AtomicMass) ?? seed?.mass ?? null,
            electronConfig: String(row.ElectronConfiguration ?? '') || seed?.electronConfig || '',
            electronegativity: toNumber(row.Electronegativity) ?? seed?.electronegativity ?? null,
            atomicRadius: toNumber(row.AtomicRadius) ?? seed?.atomicRadius ?? null,
            ionizationEnergy: toNumber(row.IonizationEnergy) ?? seed?.ionizationEnergy ?? null,
            electronAffinity: toNumber(row.ElectronAffinity) ?? seed?.electronAffinity ?? null,
            meltingPoint: toNumber(row.MeltingPoint) ?? seed?.meltingPoint ?? null,
            boilingPoint: toNumber(row.BoilingPoint) ?? seed?.boilingPoint ?? null,
            density: toNumber(row.Density) ?? seed?.density ?? null,
            phase: mapPhase(row.StandardState) ?? seed?.phase ?? 'unknown',
          } as ElementRecord
        }).filter(Boolean) as ElementRecord[]
      } catch {
        return null
      }
    },
    staleTime: 1000 * 60 * 60 * 24,
    initialData: null,
  })

  const elements = data ?? seedElements
  const bySymbol = new Map(elements.map((el) => [el.symbol, el]))

  return {
    data,
    isLoading,
    isError,
    error,
    elements,
    bySymbol,
  }
}
