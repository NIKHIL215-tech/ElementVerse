import type { ElementCategory, HeatmapPropertyMeta } from '@/types/element'

export const heatmapProperties: HeatmapPropertyMeta[] = [
  { key: 'electronegativity', label: 'Electronegativity', unit: 'Pauling' },
  { key: 'atomicRadius', label: 'Atomic Radius', unit: 'pm' },
  { key: 'ionizationEnergy', label: 'Ionization Energy', unit: 'eV' },
  { key: 'electronAffinity', label: 'Electron Affinity', unit: 'eV' },
  { key: 'meltingPoint', label: 'Melting Point', unit: 'K' },
  { key: 'boilingPoint', label: 'Boiling Point', unit: 'K' },
  { key: 'density', label: 'Density', unit: 'g/cm3' },
  { key: 'crustalAbundance', label: 'Crustal Abundance', unit: 'ppm' },
]

export const categoryLabel: Record<ElementCategory, string> = {
  'alkali-metal': 'Alkali Metal',
  'alkaline-earth-metal': 'Alkaline Earth',
  'transition-metal': 'Transition Metal',
  'post-transition-metal': 'Post-Transition Metal',
  metalloid: 'Metalloid',
  nonmetal: 'Nonmetal',
  halogen: 'Halogen',
  'noble-gas': 'Noble Gas',
  lanthanide: 'Lanthanide',
  actinide: 'Actinide',
  unknown: 'Unknown',
}

export const categoryColor: Record<ElementCategory, string> = {
  'alkali-metal': '#ef4444',
  'alkaline-earth-metal': '#f97316',
  'transition-metal': '#eab308',
  'post-transition-metal': '#84cc16',
  metalloid: '#10b981',
  nonmetal: '#06b6d4',
  halogen: '#3b82f6',
  'noble-gas': '#8b5cf6',
  lanthanide: '#ec4899',
  actinide: '#f43f5e',
  unknown: '#64748b',
}
