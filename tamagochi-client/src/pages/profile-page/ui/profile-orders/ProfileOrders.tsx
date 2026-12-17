import clsx from 'clsx';
import { useState } from 'react';

import { OrderList, type Order } from '@/entities/order';
import { Modal } from '@/shared/ui';

import { OrderDetails } from '../order-details/OrderDetails';
import styles from './ProfileOrders.module.css';

type OrdersTab = 'active' | 'completed';

type ProfileOrdersProps = {
  orders: Order[];
};

const isCompletedOrder = (order: Order) => {
  return order.status === 'DELIVERED' || order.status === 'CANCELLED';
};

export const ProfileOrders = ({ orders }: ProfileOrdersProps) => {
  const [activeTab, setActiveTab] = useState<OrdersTab>('active');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filteredOrders = orders.filter((order) => {
    return activeTab === 'completed' ? isCompletedOrder(order) : !isCompletedOrder(order);
  });

  return (
    <>
      <div className={styles.ordersContainer}>
        <div className={styles.ordersHeader}>
          <h2 className={styles.ordersTitle}>Заказы</h2>
          <div className={styles.actions}>
            <button
              type="button"
              className={clsx(styles.button, { [styles.active]: activeTab === 'active' })}
              onClick={() => setActiveTab('active')}>
              Активные
            </button>

            <button
              type="button"
              className={clsx(styles.button, { [styles.active]: activeTab === 'completed' })}
              onClick={() => setActiveTab('completed')}>
              Завершённые
            </button>
          </div>
        </div>
        <OrderList orders={filteredOrders} onOrderClick={setSelectedOrder} />
      </div>

      {selectedOrder && (
        <Modal title="Детали заказа" onClose={() => setSelectedOrder(null)}>
          <OrderDetails order={selectedOrder} />
        </Modal>
      )}
    </>
  );
};
