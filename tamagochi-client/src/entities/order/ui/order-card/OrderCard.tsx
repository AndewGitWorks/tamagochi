import { ArrowRightIcon } from '@/assets/icons';
import happyTamagotchiImage from '@/assets/images/happy-tamagotchi.webp';
import workingTamagotchiImage from '@/assets/images/working-tamagotchi.webp';
import { Divider } from '@/shared/ui';

import type { Order, OrderStatus } from '../../services/order.types';

import styles from './OrderCard.module.css';

type OrderCardProps = {
  order: Order;
};

const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  PENDING: 'В обработке',
  PAID: 'Оплачен',
  PAYMENT_FAILED: 'Ошибка оплаты',
  DELIVERING: 'Доставляется',
  DELIVERED: 'Доставлен',
  CANCELLED: 'Отменён',
};

const dateFormatter = new Intl.DateTimeFormat('ru-RU');

const priceFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
});

export const OrderCard = ({ order }: OrderCardProps) => {
  const createdAt = dateFormatter.format(new Date(order.createdAt));
  const totalPrice = priceFormatter.format(order.totalPrice);
  const isCompleted = order.status === 'DELIVERED' || order.status === 'CANCELLED';
  const orderImage = isCompleted ? happyTamagotchiImage : workingTamagotchiImage;

  return (
    <div className={styles.orderCard}>
      <img src={orderImage} alt="" className={styles.media} />

      <div className={styles.content}>
        <div className={styles.header}>
          <span className={styles.label}>Номер заказа:</span>
          <span className={styles.orderNumber}>{order.number}</span>
        </div>

        <Divider height="2px" color="var(--color-surface-muted)" />

        <div className={styles.details}>
          <div className={styles.detailItem}>
            <span className={styles.label}>Создан:</span>
            <span className={styles.value}>{createdAt}</span>
          </div>
          <div className={styles.detailItem}>
            <span className={styles.label}>Сумма:</span>
            <span className={styles.value}>{totalPrice}</span>
          </div>
          <div className={styles.detailItem}>
            <span className={styles.label}>Статус:</span>
            <span className={styles.value}>{ORDER_STATUS_LABELS[order.status]}</span>
          </div>
        </div>
      </div>

      <button type="button" className={styles.arrowButton}>
        <ArrowRightIcon />
      </button>
    </div>
  );
};
