import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import type { Payer } from '../types'

interface PayerCardProps {
  payer: Payer
}

export function PayerCard({ payer }: PayerCardProps) {
  const [open, setOpen] = useState(false)

  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <button
        type="button"
        className="flex w-full items-center justify-between px-4 py-3 text-left md:hidden"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
      >
        <span>
          <span className="block text-sm font-semibold text-slate-900">
            Реквизиты плательщика
          </span>
          <span className="mt-0.5 block text-sm text-slate-600">{payer.name}</span>
        </span>
        <ChevronDown
          className={`h-5 w-5 text-slate-500 transition ${open ? 'rotate-180' : ''}`}
          aria-hidden
        />
      </button>

      <div className={`${open ? 'block' : 'hidden'} border-t border-slate-100 px-4 py-4 md:block md:border-t-0 md:p-5`}>
        <h2 className="hidden text-sm font-semibold text-slate-900 md:block">
          Покупатель и плательщик
        </h2>
        <dl className="mt-0 grid gap-3 text-sm md:mt-4 md:grid-cols-2">
          <div>
            <dt className="text-slate-500">Организация</dt>
            <dd className="mt-0.5 font-medium text-slate-900">{payer.name}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Email</dt>
            <dd className="mt-0.5 font-medium text-slate-900">{payer.email}</dd>
          </div>
          <div>
            <dt className="text-slate-500">ИНН</dt>
            <dd className="mt-0.5 font-medium tabular-nums text-slate-900">{payer.inn}</dd>
          </div>
          <div>
            <dt className="text-slate-500">КПП</dt>
            <dd className="mt-0.5 font-medium tabular-nums text-slate-900">{payer.kpp}</dd>
          </div>
          <div className="md:col-span-2">
            <dt className="text-slate-500">Адрес</dt>
            <dd className="mt-0.5 font-medium text-slate-900">{payer.address}</dd>
          </div>
        </dl>
        <p className="mt-4 rounded-lg bg-slate-50 px-3 py-2 text-xs leading-5 text-slate-600">
          {payer.note} Данные и счёт учебные и не предназначены для реальной оплаты.
        </p>
      </div>
    </section>
  )
}
