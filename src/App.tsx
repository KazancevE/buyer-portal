import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { DemoSwitcher } from './components/DemoSwitcher'
import { InvoiceActions } from './components/InvoiceActions'
import { ItemsTable } from './components/ItemsTable'
import { PayerCard } from './components/PayerCard'
import { ProcessingStepper } from './components/ProcessingStepper'
import { StatusBadge } from './components/StatusBadge'
import { TotalsCard } from './components/TotalsCard'
import { filterItems } from './lib/filter'
import {
  DEFAULT_SCENARIO_ID,
  getScenario,
  order,
  SCENARIO_LIST,
} from './lib/scenarios'
import { PAYMENT_LABELS, PROCESSING_LABELS } from './lib/status'
import { calculateOrderTotals } from './lib/totals'
import type { ItemFilter, PaymentStatus, ScenarioId } from './types'

const FILTERS: { id: ItemFilter; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'matched', label: 'Подобранные' },
  { id: 'pending', label: 'Ожидают подбора' },
]

function paymentTone(status: PaymentStatus) {
  if (status === 'paid') return 'emerald' as const
  if (status === 'unpaid') return 'amber' as const
  return 'slate' as const
}

export default function App() {
  const [scenarioId, setScenarioId] = useState<ScenarioId>(DEFAULT_SCENARIO_ID)
  const [statusFilter, setStatusFilter] = useState<ItemFilter>('all')
  const [query, setQuery] = useState('')

  const scenario = getScenario(scenarioId)
  const totals = useMemo(
    () => calculateOrderTotals(scenario.items),
    [scenario.items],
  )
  const visibleItems = useMemo(
    () => filterItems(scenario.items, statusFilter, query),
    [scenario.items, statusFilter, query],
  )

  function handleScenarioChange(id: ScenarioId) {
    setScenarioId(id)
    setStatusFilter('all')
    setQuery('')
  }

  return (
    <div className="min-h-svh bg-slate-50 text-slate-900">
      <DemoSwitcher
        scenarios={SCENARIO_LIST}
        value={scenarioId}
        onChange={handleScenarioChange}
      />

      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-5 sm:px-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0">
            <p className="text-sm font-medium text-indigo-700">Кабинет покупателя</p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Заявка №{order.number}
            </h1>
            <div className="mt-3 flex flex-wrap gap-2">
              <StatusBadge tone="indigo">
                Обработка: {PROCESSING_LABELS[scenario.processingStatus]}
              </StatusBadge>
              <StatusBadge tone={paymentTone(scenario.paymentStatus)}>
                Оплата: {PAYMENT_LABELS[scenario.paymentStatus]}
              </StatusBadge>
            </div>
          </div>
          <InvoiceActions
            available={scenario.invoiceAvailable}
            invoiceNumber={order.invoice.number}
          />
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-5 sm:px-6 sm:py-6">
        <section className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4 sm:p-5">
          <h2 className="text-sm font-semibold text-indigo-950">
            {scenario.nextStepTitle}
          </h2>
          <p className="mt-2 text-sm leading-6 text-indigo-950/80">
            {scenario.nextStepText}
          </p>
          {scenario.demoNote ? (
            <p className="mt-2 text-sm text-indigo-800">{scenario.demoNote}</p>
          ) : null}
        </section>

        <ProcessingStepper
          current={scenario.processingStatus}
          buyerActionRequired={scenario.buyerActionRequired}
        />

        <PayerCard payer={order.payer} />

        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">Товарные позиции</h2>
              <p className="mt-1 text-sm text-slate-600">
                Исходный запрос связан с предложенным товаром поставщика.
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="flex rounded-lg bg-slate-100 p-1">
                {FILTERS.map((filter) => (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setStatusFilter(filter.id)}
                    className={`rounded-md px-3 py-1.5 text-sm ${
                      statusFilter === filter.id
                        ? 'bg-white font-medium text-slate-900 shadow-sm'
                        : 'text-slate-600'
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
              <label className="relative min-w-0 sm:w-64">
                <span className="sr-only">Поиск по названию или артикулу</span>
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Название или артикул"
                  className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm outline-none ring-indigo-500 focus:ring-2"
                />
              </label>
            </div>
          </div>
        </section>

        {visibleItems.length > 0 ? (
          <ItemsTable items={visibleItems} />
        ) : (
          <p className="rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-8 text-center text-sm text-slate-600">
            По выбранному фильтру и запросу позиций нет.
          </p>
        )}

        <TotalsCard
          totals={totals}
          invoiceNumber={order.invoice.number}
          invoiceAvailable={scenario.invoiceAvailable}
        />

        <p className="pb-4 text-xs leading-5 text-slate-500">
          Учебный прототип. Реквизиты, цены и счёт {order.invoice.number} вымышлены и не
          предназначены для реальной оплаты.
        </p>
      </main>
    </div>
  )
}
