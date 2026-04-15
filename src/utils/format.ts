export function formatValue(value: number | null | undefined, digits = 2): string {
  if (value === null || value === undefined || Number.isNaN(value)) return 'N/A'
  return Number(value).toLocaleString(undefined, { maximumFractionDigits: digits })
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

export function parseOxidationStates(raw?: string): number[] {
  if (!raw) return []
  return raw
    .split(',')
    .map((entry) => Number(entry.trim().replace('+', '')))
    .filter((n) => !Number.isNaN(n))
}
