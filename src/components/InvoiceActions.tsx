import { Download, ExternalLink } from 'lucide-react'
import { getInvoiceHref } from '../lib/invoice'

interface InvoiceActionsProps {
  available: boolean
  invoiceNumber: string
}

export function InvoiceActions({ available, invoiceNumber }: InvoiceActionsProps) {
  const href = getInvoiceHref()

  if (!available) {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-600">
        <p className="font-medium text-slate-800">Скачать счёт PDF</p>
        <p className="mt-1">
          Счёт ещё не выставлен. Кнопка станет доступна после подбора товаров и
          формирования предложения.
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-2 sm:flex-row">
      <a
        href={href}
        download="invoice-demo.pdf"
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
      >
        <Download className="h-4 w-4" aria-hidden />
        Скачать счёт PDF
      </a>
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
      >
        <ExternalLink className="h-4 w-4" aria-hidden />
        Открыть PDF
      </a>
      <p className="sr-only">Учебный счёт {invoiceNumber}</p>
    </div>
  )
}
