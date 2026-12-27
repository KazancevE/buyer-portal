import { describe, expect, it } from 'vitest'
import { formatKopecks, formatKopecksOrPending } from './money'

describe('formatKopecks', () => {
  it('formats whole rubles with a thousands separator', () => {
    expect(formatKopecks(13178600)).toBe('131\u00a0786\u00a0₽')
    expect(formatKopecks(203800)).toBe('2\u00a0038\u00a0₽')
    expect(formatKopecks(0)).toBe('0\u00a0₽')
  })

  it('keeps kopecks when the amount is not a whole ruble', () => {
    expect(formatKopecks(199)).toBe('1,99\u00a0₽')
    expect(formatKopecks(50)).toBe('0,50\u00a0₽')
  })

  it('does not treat a missing price as zero', () => {
    expect(formatKopecksOrPending(null, 'Уточняется')).toBe('Уточняется')
    expect(formatKopecksOrPending(90500, 'Уточняется')).toBe('905\u00a0₽')
  })
})
