import type { ItemFilter, OrderItem } from '../types'

export function filterItems(
  items: OrderItem[],
  statusFilter: ItemFilter,
  query: string,
): OrderItem[] {
  const normalized = query.trim().toLowerCase()

  return items.filter((item) => {
    if (statusFilter !== 'all' && item.status !== statusFilter) {
      return false
    }

    if (!normalized) {
      return true
    }

    const haystack = [item.clientName, item.supplierName, item.supplierSku]
      .filter((value): value is string => Boolean(value))
      .join(' ')
      .toLowerCase()

    return haystack.includes(normalized)
  })
}
