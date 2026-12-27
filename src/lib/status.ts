import type { PaymentStatus, ProcessingStatus } from '../types'

export const PROCESSING_STEPS: ProcessingStatus[] = [
  'accepted',
  'matching',
  'offer_ready',
  'shipping',
  'completed',
]

export const PROCESSING_LABELS: Record<ProcessingStatus, string> = {
  accepted: 'Принята',
  matching: 'Подбор товаров',
  offer_ready: 'Предложение готово',
  shipping: 'В отгрузке',
  completed: 'Завершена',
}

export const PAYMENT_STEPS: PaymentStatus[] = ['not_invoiced', 'unpaid', 'paid']

export const PAYMENT_LABELS: Record<PaymentStatus, string> = {
  not_invoiced: 'Счёт не выставлен',
  unpaid: 'Ожидает оплаты',
  paid: 'Оплачен',
}

export function processingIndex(status: ProcessingStatus): number {
  return PROCESSING_STEPS.indexOf(status)
}

export function nextProcessingStatus(
  status: ProcessingStatus,
): ProcessingStatus | null {
  const index = processingIndex(status)
  if (index < 0 || index >= PROCESSING_STEPS.length - 1) {
    return null
  }
  return PROCESSING_STEPS[index + 1]
}

export function canTransitionProcessing(
  from: ProcessingStatus,
  to: ProcessingStatus,
): boolean {
  return nextProcessingStatus(from) === to
}

export function nextPaymentStatus(status: PaymentStatus): PaymentStatus | null {
  if (status === 'not_invoiced') return 'unpaid'
  if (status === 'unpaid') return 'paid'
  return null
}

export function canTransitionPayment(
  from: PaymentStatus,
  to: PaymentStatus,
): boolean {
  return nextPaymentStatus(from) === to
}

export function canIssueInvoice(
  processing: ProcessingStatus,
  payment: PaymentStatus,
): boolean {
  return (
    payment === 'not_invoiced' &&
    (processing === 'matching' || processing === 'offer_ready')
  )
}

export function canStartShipping(
  processing: ProcessingStatus,
  payment: PaymentStatus,
): boolean {
  return processing === 'offer_ready' && payment === 'paid'
}

export function isBuyerActionRequired(
  processing: ProcessingStatus,
  payment: PaymentStatus,
): boolean {
  return processing === 'offer_ready' && payment === 'unpaid'
}

export function paymentLabelFromSource(sourceStatus: string): string {
  if (sourceStatus === 'unpaid') return PAYMENT_LABELS.unpaid
  if (sourceStatus === 'paid') return PAYMENT_LABELS.paid
  if (sourceStatus === 'not_invoiced') return PAYMENT_LABELS.not_invoiced
  return sourceStatus
}
