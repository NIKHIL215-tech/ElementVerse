export interface TablePosition {
  period: number
  group: number | null
  row: number
  col: number
}

export function tableGridPosition(period: number, group: number | null): TablePosition {
  if (group === null) {
    return { period, group, row: period + 2, col: 3 }
  }

  return {
    period,
    group,
    row: period,
    col: group,
  }
}
