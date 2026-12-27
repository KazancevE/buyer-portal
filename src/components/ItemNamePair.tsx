import type { OrderItem } from '../types'

interface ItemNamePairProps {
  item: OrderItem
}

export function ItemNamePair({ item }: ItemNamePairProps) {
  return (
    <div className="min-w-0 space-y-2">
      <div>
        <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
          Ваш запрос
        </p>
        <p className="break-words text-sm font-medium text-slate-900">{item.clientName}</p>
      </div>
      <div className="rounded-lg bg-slate-50 px-2.5 py-2">
        <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
          Подобранный товар
        </p>
        {item.status === 'matched' && item.supplierName ? (
          <>
            <p className="break-words text-sm text-slate-800">{item.supplierName}</p>
            <p className="mt-0.5 text-xs tabular-nums text-slate-500">
              Артикул {item.supplierSku}
              {item.isDemoMatch ? ' · демо-подбор' : ''}
            </p>
          </>
        ) : (
          <p className="text-sm text-slate-600">Поставщик ещё подбирает аналог</p>
        )}
      </div>
    </div>
  )
}
