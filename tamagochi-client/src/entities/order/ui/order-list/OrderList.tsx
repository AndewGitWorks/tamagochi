import type { Order } from '../../services/order.types';

import { OrderCard } from '../order-card/OrderCard';
import styles from './OrderList.module.css';

type OrderListProps = {
  orders: Order[];
};

export const OrderList = ({ orders }: OrderListProps) => {
  if (!orders.length) {
    return <p className={styles.emptyMessage}>Заказов в этой категории ещё нет :(</p>;
  }

  return (
    <div className={styles.orderList}>
      {orders.map((order) => (
        <OrderCard key={order.id} order={order} />
      ))}
    </div>
  );
};
