import type { OrderItem } from '../types'

export interface OrderTotals {
  matchedCount: number
  pendingCount: number
  totalCount: number
  matchedKopecks: number
  isPreliminary: boolean
}

export function isMatchedItem(item: OrderItem): boolean {
  return item.status === 'matched' && item.lineTotalKopecks != null
}

export function sumMatchedKopecks(items: OrderItem[]): number {
  return items.reduce((sum, item) => {
    if (!isMatchedItem(item) || item.lineTotalKopecks == null) {
      return sum
    }
    return sum + item.lineTotalKopecks
  }, 0)
}

export function calculateOrderTotals(items: OrderItem[]): OrderTotals {
  const matchedCount = items.filter((item) => item.status === 'matched').length
  const pendingCount = items.filter((item) => item.status === 'pending').length

  return {
    matchedCount,
    pendingCount,
    totalCount: items.length,
    matchedKopecks: sumMatchedKopecks(items),
    isPreliminary: pendingCount > 0,
  }
}
