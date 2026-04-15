import elementsJson from '@/data/elements.json'
import type { ElementRecord } from '@/types/element'

export const seedElements = elementsJson as ElementRecord[]
export const seedBySymbol = new Map(seedElements.map((el) => [el.symbol, el]))
export const seedByNumber = new Map(seedElements.map((el) => [el.number, el]))
