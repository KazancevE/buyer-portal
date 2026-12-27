export type ItemStatus = 'matched' | 'pending'

export type ProcessingStatus =
  | 'accepted'
  | 'matching'
  | 'offer_ready'
  | 'shipping'
  | 'completed'

export type PaymentStatus = 'not_invoiced' | 'unpaid' | 'paid'

export type ScenarioId =
  | 'matching'
  | 'accepted'
  | 'offer_ready'
  | 'shipping'
  | 'completed'

export type ItemFilter = 'all' | 'matched' | 'pending'

export interface Payer {
  name: string
  inn: string
  kpp: string
  address: string
  email: string
  isFictional: boolean
  note: string
}

export interface Invoice {
  number: string
  filename: string
  url: string
  isTraining: boolean
  note: string
}

export interface OrderItem {
  id: number
  clientName: string
  supplierName: string | null
  supplierSku: string | null
  quantity: number
  unit: string
  unitPriceKopecks: number | null
  lineTotalKopecks: number | null
  shippingEta: string | null
  status: ItemStatus
  isDemoMatch?: boolean
}

export interface OrderData {
  number: string
  paymentStatus: string
  processedCount: number
  totalCount: number
  currency: string
  totalKopecks: number
  payer: Payer
  invoice: Invoice
  items: OrderItem[]
  processingNote: string
}

export interface Scenario {
  id: ScenarioId
  label: string
  processingStatus: ProcessingStatus
  paymentStatus: PaymentStatus
  items: OrderItem[]
  invoiceAvailable: boolean
  buyerActionRequired: boolean
  nextStepTitle: string
  nextStepText: string
  demoNote: string | null
}
