import { Check } from 'lucide-react'
import {
  PROCESSING_LABELS,
  PROCESSING_STEPS,
  nextProcessingStatus,
  processingIndex,
} from '../lib/status'
import type { ProcessingStatus } from '../types'

interface ProcessingStepperProps {
  current: ProcessingStatus
  buyerActionRequired: boolean
}

export function ProcessingStepper({
  current,
  buyerActionRequired,
}: ProcessingStepperProps) {
  const currentIndex = processingIndex(current)
  const next = nextProcessingStatus(current)

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">Обработка заявки</h2>
          <p className="mt-1 text-sm text-slate-600">
            Сейчас: {PROCESSING_LABELS[current]}
            {next ? ` · дальше: ${PROCESSING_LABELS[next]}` : ' · это финальный этап'}
          </p>
        </div>
        <p
          className={`text-sm font-medium ${
            buyerActionRequired ? 'text-indigo-700' : 'text-slate-500'
          }`}
        >
          {buyerActionRequired
            ? 'Требуется действие покупателя'
            : 'Действие покупателя не требуется'}
        </p>
      </div>

      <ol className="mb-1 flex items-center gap-1 md:hidden" aria-label="Этапы обработки">
        {PROCESSING_STEPS.map((step, index) => {
          const done = index < currentIndex
          const active = index === currentIndex
          return (
            <li key={step} className="flex flex-1 items-center gap-1">
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                  done || active ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-600'
                }`}
                title={PROCESSING_LABELS[step]}
              >
                {done ? <Check className="h-3.5 w-3.5" aria-hidden /> : index + 1}
              </span>
              {index < PROCESSING_STEPS.length - 1 ? (
                <span
                  className={`h-0.5 flex-1 ${index < currentIndex ? 'bg-indigo-400' : 'bg-slate-200'}`}
                />
              ) : null}
            </li>
          )
        })}
      </ol>
      <p className="text-sm font-medium text-slate-800 md:hidden">
        {PROCESSING_LABELS[current]}
      </p>

      <ol className="hidden gap-3 md:grid md:grid-cols-5">
        {PROCESSING_STEPS.map((step, index) => {
          const done = index < currentIndex
          const active = index === currentIndex
          return (
            <li
              key={step}
              className={`rounded-xl border px-3 py-3 ${
                active
                  ? 'border-indigo-300 bg-indigo-50'
                  : done
                    ? 'border-slate-200 bg-slate-50'
                    : 'border-slate-200 bg-white'
              }`}
            >
              <div className="flex items-center gap-2">
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold ${
                    done || active ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {done ? <Check className="h-3.5 w-3.5" aria-hidden /> : index + 1}
                </span>
                <span
                  className={`text-sm font-medium ${
                    active || done ? 'text-slate-900' : 'text-slate-500'
                  }`}
                >
                  {PROCESSING_LABELS[step]}
                </span>
              </div>
              <p className="mt-2 text-xs text-slate-500">
                {done ? 'Пройден' : active ? 'Текущий этап' : 'Впереди'}
              </p>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
