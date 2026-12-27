import { describe, expect, it } from 'vitest'
import {
  canIssueInvoice,
  canStartShipping,
  canTransitionPayment,
  canTransitionProcessing,
  isBuyerActionRequired,
  nextPaymentStatus,
  nextProcessingStatus,
  paymentLabelFromSource,
  PROCESSING_STEPS,
} from './status'

describe('processing status model', () => {
  it('moves only one step forward along the buyer-facing chain', () => {
    expect(PROCESSING_STEPS).toEqual([
      'accepted',
      'matching',
      'offer_ready',
      'shipping',
      'completed',
    ])
    expect(nextProcessingStatus('accepted')).toBe('matching')
    expect(nextProcessingStatus('matching')).toBe('offer_ready')
    expect(nextProcessingStatus('offer_ready')).toBe('shipping')
    expect(nextProcessingStatus('shipping')).toBe('completed')
    expect(nextProcessingStatus('completed')).toBeNull()
  })

  it('rejects skips, reverse moves and staying on the same step', () => {
    expect(canTransitionProcessing('accepted', 'matching')).toBe(true)
    expect(canTransitionProcessing('accepted', 'offer_ready')).toBe(false)
    expect(canTransitionProcessing('matching', 'accepted')).toBe(false)
    expect(canTransitionProcessing('shipping', 'shipping')).toBe(false)
    expect(canTransitionProcessing('completed', 'shipping')).toBe(false)
  })
})

describe('payment status model', () => {
  it('maps the source unpaid value to the awaiting-payment step', () => {
    expect(paymentLabelFromSource('unpaid')).toBe('Ожидает оплаты')
    expect(nextPaymentStatus('not_invoiced')).toBe('unpaid')
    expect(nextPaymentStatus('unpaid')).toBe('paid')
    expect(nextPaymentStatus('paid')).toBeNull()
  })

  it('allows invoice issue and payment only in order', () => {
    expect(canTransitionPayment('not_invoiced', 'unpaid')).toBe(true)
    expect(canTransitionPayment('unpaid', 'paid')).toBe(true)
    expect(canTransitionPayment('not_invoiced', 'paid')).toBe(false)
    expect(canTransitionPayment('paid', 'unpaid')).toBe(false)
  })

  it('keeps payment independent from processing, with explicit gates', () => {
    expect(canIssueInvoice('accepted', 'not_invoiced')).toBe(false)
    expect(canIssueInvoice('matching', 'not_invoiced')).toBe(true)
    expect(canStartShipping('offer_ready', 'unpaid')).toBe(false)
    expect(canStartShipping('offer_ready', 'paid')).toBe(true)
    expect(isBuyerActionRequired('matching', 'unpaid')).toBe(false)
    expect(isBuyerActionRequired('offer_ready', 'unpaid')).toBe(true)
    expect(isBuyerActionRequired('offer_ready', 'paid')).toBe(false)
  })
})
