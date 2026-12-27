import { formatKopecks } from '../lib/money'
import type { OrderTotals } from '../lib/totals'

interface TotalsCardProps {
  totals: OrderTotals
  invoiceNumber: string
  invoiceAvailable: boolean
}

function pendingHint(totals: OrderTotals): string {
  if (totals.pendingCount === 1) {
    return 'оставшейся позиции'
  }
  return 'оставшихся позиций'
}

export function TotalsCard({
  totals,
  invoiceNumber,
  invoiceAvailable,
}: TotalsCardProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            {totals.isPreliminary ? 'Предварительный итог' : 'Итог по заявке'}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Оценено {totals.matchedCount} из {totals.totalCount} позиций
          </p>
        </div>
        <p className="text-2xl font-semibold tabular-nums text-slate-900">
          {totals.matchedCount === 0 ? 'Пока нет оценки' : formatKopecks(totals.matchedKopecks)}
        </p>
      </div>
      {totals.isPreliminary ? (
        <p className="mt-4 rounded-lg bg-amber-50 px-3 py-2 text-sm leading-6 text-amber-900">
          {totals.matchedCount === 0
            ? `Пока ни одна из ${totals.totalCount} позиций не оценена. Итог появится после подбора.`
            : `Это предварительный итог по ${totals.matchedCount} из ${totals.totalCount} позиций. Сумма может измениться после подбора ${pendingHint(totals)}.`}
          {invoiceAvailable && totals.matchedCount > 0
            ? ` Текущий счёт ${invoiceNumber} включает только ${totals.matchedCount} подобранных позиций.`
            : ' Счёт появится после подбора и пока не включает неоценённые позиции.'}
        </p>
      ) : (
        <p className="mt-4 text-sm leading-6 text-slate-600">
          Все позиции подобраны, итог учитывает полный состав заявки.
        </p>
      )}
    </section>
  )
}
