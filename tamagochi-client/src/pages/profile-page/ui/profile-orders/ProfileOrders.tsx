import clsx from 'clsx';
import { useState } from 'react';

import { OrderList } from '@/entities/order';

import styles from './ProfileOrders.module.css';

type OrdersTab = 'active' | 'completed';

export const ProfileOrders = () => {
  const [activeTab, setActiveTab] = useState<OrdersTab>('active');

  return (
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
      <OrderList />
    </div>
  );
};
