import type { OrderStatus } from '../services/order.types';

const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  PENDING: 'В обработке',
  AWAITING_PAYMENT: 'Ожидает оплаты',
  PAID: 'Оплачен',
  PAYMENT_FAILED: 'Ошибка оплаты',
  DELIVERING: 'Доставляется',
  DELIVERED: 'Доставлен',
  CANCELLED: 'Отменён',
};

export const formatOrderDate = (date: string) => {
  return new Date(date).toLocaleDateString('ru-RU');
};

export const formatOrderPrice = (price: number) => {
  return price.toLocaleString('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
};

export const getOrderStatusLabel = (status: OrderStatus) => {
  return ORDER_STATUS_LABELS[status];
};
