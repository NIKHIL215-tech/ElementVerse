import type { HeatmapProperty } from '@/types/element'

export interface CitationEntry {
  label: string
  source: string
  url: string
}

export type CitationMap = Record<string, CitationEntry>

export const citationKeys: Array<HeatmapProperty | 'mass' | 'electronConfig' | 'summary' | 'category'> = [
  'mass',
  'electronConfig',
  'electronegativity',
  'atomicRadius',
  'ionizationEnergy',
  'electronAffinity',
  'meltingPoint',
  'boilingPoint',
  'density',
  'crustalAbundance',
  'category',
  'summary',
]
