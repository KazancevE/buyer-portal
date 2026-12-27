import orderJson from '../data/order.json'
import type { OrderData, OrderItem, Scenario, ScenarioId } from '../types'

export const order = orderJson as OrderData

export const DEFAULT_SCENARIO_ID: ScenarioId = 'matching'

const DEMO_ITEM_10: OrderItem = {
  id: 10,
  clientName: 'Тройник DN160/110 45°',
  supplierName: 'Тройник ПВХ для наружной канализации DN160×110, 45°',
  supplierSku: 'DEMO-010',
  quantity: 4,
  unit: 'шт.',
  unitPriceKopecks: 248000,
  lineTotalKopecks: 992000,
  shippingEta: '5-7 рабочих дней после оплаты',
  status: 'matched',
  isDemoMatch: true,
}

function cloneItems(items: OrderItem[]): OrderItem[] {
  return items.map((item) => ({ ...item }))
}

function asPending(item: OrderItem): OrderItem {
  return {
    ...item,
    supplierName: null,
    supplierSku: null,
    unitPriceKopecks: null,
    lineTotalKopecks: null,
    shippingEta: null,
    status: 'pending',
    isDemoMatch: false,
  }
}

function withDemoMatch(items: OrderItem[]): OrderItem[] {
  return items.map((item) => (item.id === 10 ? { ...DEMO_ITEM_10 } : { ...item }))
}

function markShipped(items: OrderItem[]): OrderItem[] {
  return items.map((item) => ({
    ...item,
    shippingEta: 'Отгружено',
  }))
}

const sourceItems = cloneItems(order.items)
const matchedAllItems = withDemoMatch(sourceItems)
const pendingAllItems = sourceItems.map(asPending)

export const SCENARIOS: Record<ScenarioId, Scenario> = {
  matching: {
    id: 'matching',
    label: 'Подбор товаров (9 из 10)',
    processingStatus: 'matching',
    paymentStatus: 'unpaid',
    items: sourceItems,
    invoiceAvailable: true,
    buyerActionRequired: false,
    nextStepTitle: 'Что происходит и что делать дальше',
    nextStepText:
      'Менеджер ещё подбирает одну позицию. Девять товаров уже есть в предложении, счёт DEMO-853933 выставлен на эту сумму и ожидает оплаты. Можно скачать счёт сейчас или дождаться подбора оставшейся позиции: итог предварительный и может измениться.',
    demoNote: null,
  },
  accepted: {
    id: 'accepted',
    label: 'Заявка принята (0 из 10)',
    processingStatus: 'accepted',
    paymentStatus: 'not_invoiced',
    items: pendingAllItems,
    invoiceAvailable: false,
    buyerActionRequired: false,
    nextStepTitle: 'Что происходит и что делать дальше',
    nextStepText:
      'Заявка принята в работу. Все позиции находятся в подборе, счёт ещё не сформирован. От вас сейчас ничего не требуется: после подбора появится предложение и кнопка скачивания счёта.',
    demoNote: 'Демо-состояние: заявка только что принята, подбор ещё не начался.',
  },
  offer_ready: {
    id: 'offer_ready',
    label: 'Предложение готово (10 из 10)',
    processingStatus: 'offer_ready',
    paymentStatus: 'unpaid',
    items: matchedAllItems,
    invoiceAvailable: true,
    buyerActionRequired: true,
    nextStepTitle: 'Что происходит и что делать дальше',
    nextStepText:
      'Все 10 позиций подобраны. Проверьте состав предложения и оплатите счёт. После оплаты заявка перейдёт к подготовке отгрузки. Скачиваемый PDF остаётся учебным счётом DEMO-853933 по исходным девяти позициям.',
    demoNote:
      'Демо-состояние: позиция №10 подобрана условно, цена и срок нужны только для проверки интерфейса.',
  },
  shipping: {
    id: 'shipping',
    label: 'Оплачена, в отгрузке',
    processingStatus: 'shipping',
    paymentStatus: 'paid',
    items: matchedAllItems,
    invoiceAvailable: true,
    buyerActionRequired: false,
    nextStepTitle: 'Что происходит и что делать дальше',
    nextStepText:
      'Счёт оплачен, заказ готовится к отгрузке. Семь позиций уйдут за 2–3 рабочих дня, три позиции — за 5–7 рабочих дней. От вас дополнительных действий не требуется.',
    demoNote:
      'Демо-состояние: оплата отмечена, позиция №10 показана как подобранная для полного состава заказа.',
  },
  completed: {
    id: 'completed',
    label: 'Завершена',
    processingStatus: 'completed',
    paymentStatus: 'paid',
    items: markShipped(matchedAllItems),
    invoiceAvailable: true,
    buyerActionRequired: false,
    nextStepTitle: 'Что происходит и что делать дальше',
    nextStepText:
      'Заказ полностью отгружен, заявка закрыта. Счёт можно скачать повторно как учебный документ. Новых действий по этой заявке нет.',
    demoNote:
      'Демо-состояние: все позиции отгружены, позиция №10 ранее была подобрана условно.',
  },
}

export const SCENARIO_LIST: Scenario[] = [
  SCENARIOS.matching,
  SCENARIOS.accepted,
  SCENARIOS.offer_ready,
  SCENARIOS.shipping,
  SCENARIOS.completed,
]

export function getScenario(id: ScenarioId): Scenario {
  return SCENARIOS[id]
}
