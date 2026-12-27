import { formatKopecksOrPending } from '../lib/money'
import type { OrderItem } from '../types'
import { ItemNamePair } from './ItemNamePair'
import { StatusBadge } from './StatusBadge'

interface ItemsTableProps {
  items: OrderItem[]
}

function ItemStatus({ item }: { item: OrderItem }) {
  if (item.status === 'pending') {
    return <StatusBadge tone="amber">Ожидает подбора</StatusBadge>
  }
  return <StatusBadge tone="emerald">Подобран</StatusBadge>
}

function ItemMetrics({ item }: { item: OrderItem }) {
  return (
    <dl className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
      <div>
        <dt className="text-slate-500">Количество</dt>
        <dd className="mt-0.5 tabular-nums text-slate-900">
          {item.quantity} {item.unit}
        </dd>
      </div>
      <div>
        <dt className="text-slate-500">Цена</dt>
        <dd className="mt-0.5 tabular-nums text-slate-900">
          {formatKopecksOrPending(item.unitPriceKopecks, 'Уточняется')}
        </dd>
      </div>
      <div>
        <dt className="text-slate-500">Сумма</dt>
        <dd className="mt-0.5 font-medium tabular-nums text-slate-900">
          {formatKopecksOrPending(item.lineTotalKopecks, 'После подбора')}
        </dd>
      </div>
      <div>
        <dt className="text-slate-500">Срок отгрузки</dt>
        <dd className="mt-0.5 text-slate-900">{item.shippingEta ?? 'После подбора'}</dd>
      </div>
    </dl>
  )
}

export function ItemsTable({ items }: ItemsTableProps) {
  return (
    <>
      <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:block">
        <table className="w-full border-collapse text-left">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr className="hidden lg:table-row">
              <th className="w-12 px-3 py-3 font-medium">№</th>
              <th className="px-3 py-3 font-medium">Позиция</th>
              <th className="w-24 px-3 py-3 font-medium">Кол-во</th>
              <th className="w-28 px-3 py-3 font-medium">Цена</th>
              <th className="w-32 px-3 py-3 font-medium">Сумма</th>
              <th className="w-44 px-3 py-3 font-medium">Срок отгрузки</th>
              <th className="w-40 px-3 py-3 font-medium">Статус</th>
            </tr>
            <tr className="lg:hidden">
              <th className="w-12 px-3 py-3 font-medium">№</th>
              <th className="px-3 py-3 font-medium">Позиция и условия</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-t border-slate-100 align-top">
                <td className="px-3 py-4 text-sm tabular-nums text-slate-500">{item.id}</td>
                <td className="px-3 py-4 lg:hidden">
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <ItemNamePair item={item} />
                    <ItemStatus item={item} />
                  </div>
                  <ItemMetrics item={item} />
                </td>
                <td className="hidden px-3 py-4 lg:table-cell">
                  <ItemNamePair item={item} />
                </td>
                <td className="hidden px-3 py-4 text-sm tabular-nums text-slate-800 lg:table-cell">
                  {item.quantity} {item.unit}
                </td>
                <td className="hidden px-3 py-4 text-sm tabular-nums text-slate-800 lg:table-cell">
                  {formatKopecksOrPending(item.unitPriceKopecks, 'Уточняется')}
                </td>
                <td className="hidden px-3 py-4 text-sm font-medium tabular-nums text-slate-900 lg:table-cell">
                  {formatKopecksOrPending(item.lineTotalKopecks, 'После подбора')}
                </td>
                <td className="hidden px-3 py-4 text-sm text-slate-700 lg:table-cell">
                  {item.shippingEta ?? 'После подбора'}
                </td>
                <td className="hidden px-3 py-4 lg:table-cell">
                  <ItemStatus item={item} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-3 md:hidden">
        {items.map((item) => (
          <article
            key={item.id}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="mb-3 flex items-start justify-between gap-3">
              <p className="text-sm font-semibold text-slate-900">Позиция {item.id}</p>
              <ItemStatus item={item} />
            </div>
            <ItemNamePair item={item} />
            <div className="mt-3">
              <ItemMetrics item={item} />
            </div>
          </article>
        ))}
      </div>
    </>
  )
}
