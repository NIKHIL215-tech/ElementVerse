export type ElementCategory =
  | 'alkali-metal'
  | 'alkaline-earth-metal'
  | 'transition-metal'
  | 'post-transition-metal'
  | 'metalloid'
  | 'nonmetal'
  | 'halogen'
  | 'noble-gas'
  | 'lanthanide'
  | 'actinide'
  | 'unknown'

export type ElementPhase = 'solid' | 'liquid' | 'gas' | 'unknown'
export type ElementBlock = 's' | 'p' | 'd' | 'f'

export interface ElementRecord {
  number: number
  symbol: string
  name: string
  mass: number | null
  period: number
  group: number | null
  block: ElementBlock
  category: ElementCategory
  shells: number[]
  electronConfig: string
  electronegativity: number | null
  atomicRadius: number | null
  ionizationEnergy: number | null
  electronAffinity: number | null
  meltingPoint: number | null
  boilingPoint: number | null
  density: number | null
  phase: ElementPhase
  oxidationStates: number[]
  crustalAbundance: number | null
  discoveryYear: number | null
  discoverer: string | null
  etymology: string
  cas: string
  summary: string
  uses: string[]
  hazards: string[]
}

export type HeatmapProperty =
  | 'electronegativity'
  | 'atomicRadius'
  | 'ionizationEnergy'
  | 'electronAffinity'
  | 'meltingPoint'
  | 'boilingPoint'
  | 'density'
  | 'crustalAbundance'

export interface HeatmapPropertyMeta {
  key: HeatmapProperty
  label: string
  unit: string
}

export interface PubChemElementRow {
  AtomicNumber?: number
  Symbol?: string
  Name?: string
  AtomicMass?: number
  ElectronConfiguration?: string
  Electronegativity?: number
  AtomicRadius?: number
  IonizationEnergy?: number
  ElectronAffinity?: number
  OxidationStates?: string
  StandardState?: string
  MeltingPoint?: number
  BoilingPoint?: number
  Density?: number
  GroupBlock?: string
  YearDiscovered?: string
}

export interface PeriodicApiResponse {
  Table?: {
    Columns?: string[]
    Row?: Array<Record<string, string | number>>
  }
}
