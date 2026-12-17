import { FeedbackMessage } from '@/shared/ui';

import type { Order } from '../../services/order.types';

import { OrderCard } from '../order-card/OrderCard';
import styles from './OrderList.module.css';

type OrderListProps = {
  orders: Order[];
};

export const OrderList = ({ orders }: OrderListProps) => {
  if (!orders.length) {
    return <FeedbackMessage message="Заказов в этой категории ещё нет :(" />;
  }

  return (
    <div className={styles.orderList}>
      {orders.map((order) => (
        <OrderCard key={order.id} order={order} />
      ))}
    </div>
  );
};
