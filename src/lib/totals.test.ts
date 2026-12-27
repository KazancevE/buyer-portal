import { describe, expect, it } from 'vitest'
import { order, SCENARIOS } from './scenarios'
import { calculateOrderTotals, sumMatchedKopecks } from './totals'

describe('matched item totals', () => {
  it('sums only matched positions from the source order', () => {
    expect(sumMatchedKopecks(order.items)).toBe(13178600)
    expect(order.totalKopecks).toBe(13178600)
  })

  it('ignores pending items even if a leftover amount is present', () => {
    const items = [
      ...order.items,
      {
        ...order.items[9],
        lineTotalKopecks: 50000,
      },
    ]

    expect(sumMatchedKopecks(items)).toBe(13178600)
  })

  it('marks the default 9 of 10 state as a preliminary total', () => {
    const totals = calculateOrderTotals(SCENARIOS.matching.items)

    expect(totals.matchedCount).toBe(9)
    expect(totals.pendingCount).toBe(1)
    expect(totals.totalCount).toBe(10)
    expect(totals.matchedKopecks).toBe(13178600)
    expect(totals.isPreliminary).toBe(true)
  })

  it('updates the total after the demo match of item 10', () => {
    const totals = calculateOrderTotals(SCENARIOS.offer_ready.items)

    expect(totals.matchedCount).toBe(10)
    expect(totals.pendingCount).toBe(0)
    expect(totals.matchedKopecks).toBe(14170600)
    expect(totals.isPreliminary).toBe(false)
  })

  it('returns a zero matched total when every item is still pending', () => {
    const totals = calculateOrderTotals(SCENARIOS.accepted.items)

    expect(totals.matchedCount).toBe(0)
    expect(totals.pendingCount).toBe(10)
    expect(totals.matchedKopecks).toBe(0)
    expect(totals.isPreliminary).toBe(true)
  })
})
