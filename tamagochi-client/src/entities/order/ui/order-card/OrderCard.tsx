import { ArrowRightIcon } from '@/assets/icons';
import { Divider } from '@/shared/ui';

import styles from './OrderCard.module.css';

export const OrderCard = () => {
  return (
    <div className={styles.orderCard}>
      <img
        src="/images/9/b55007e4-343a-4232-850c-b4e01665fd51.jpg"
        alt="Чет тут будет"
        className={styles.media}
      />

      <div className={styles.content}>
        <div className={styles.header}>
          <span className={styles.label}>Номер заказа:</span>
          <span className={styles.orderNumber}>1238493829489</span>
        </div>

        <Divider height="2px" color="var(--color-surface-muted)" />

        <div className={styles.details}>
          <div className={styles.detailItem}>
            <span className={styles.label}>Получен:</span>
            <span className={styles.value}>06.09.2026</span>
          </div>
          <div className={styles.detailItem}>
            <span className={styles.label}>Сумма заказа:</span>
            <span className={styles.value}>5 000 ₽</span>
          </div>
          <div className={styles.detailItem}>
            <span className={styles.label}>Состав заказа:</span>
            <span className={styles.value}>2 шт.</span>
          </div>
        </div>
      </div>

      <button type="button" className={styles.arrowButton}>
        <ArrowRightIcon />
      </button>
    </div>
  );
};
