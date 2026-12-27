const NBSP = '\u00a0'

export function formatKopecks(kopecks: number): string {
  if (!Number.isFinite(kopecks)) {
    throw new Error('Сумма в копейках должна быть конечным числом')
  }

  const rounded = Math.round(kopecks)
  const sign = rounded < 0 ? '−' : ''
  const abs = Math.abs(rounded)
  const rubles = Math.floor(abs / 100)
  const rest = abs % 100
  const grouped = String(rubles).replace(/\B(?=(\d{3})+(?!\d))/g, NBSP)
  const fraction = rest === 0 ? '' : `,${String(rest).padStart(2, '0')}`

  return `${sign}${grouped}${fraction}${NBSP}₽`
}

export function formatKopecksOrPending(
  kopecks: number | null,
  pendingLabel: string,
): string {
  return kopecks == null ? pendingLabel : formatKopecks(kopecks)
}
