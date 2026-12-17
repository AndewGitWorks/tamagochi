import { ArrowRightIcon } from '@/assets/icons';
import happyTamagotchiImage from '@/assets/images/happy-tamagotchi.webp';
import workingTamagotchiImage from '@/assets/images/working-tamagotchi.webp';
import { Divider } from '@/shared/ui';

import type { Order } from '../../services/order.types';

import { formatOrderDate, formatOrderPrice, getOrderStatusLabel } from '../../lib/orderFormatters';
import styles from './OrderCard.module.css';

type OrderCardProps = {
  order: Order;
  onClick: () => void;
};

export const OrderCard = ({ order, onClick }: OrderCardProps) => {
  const createdAt = formatOrderDate(order.createdAt);
  const totalPrice = formatOrderPrice(order.totalPrice);
  const isCompleted = order.status === 'DELIVERED' || order.status === 'CANCELLED';
  const orderImage = isCompleted ? happyTamagotchiImage : workingTamagotchiImage;

  return (
    <button type="button" className={styles.orderCard} onClick={onClick}>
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
            <span className={styles.value}>{getOrderStatusLabel(order.status)}</span>
          </div>
        </div>
      </div>

      <span className={styles.arrowIcon} aria-hidden="true">
        <ArrowRightIcon />
      </span>
    </button>
  );
};
