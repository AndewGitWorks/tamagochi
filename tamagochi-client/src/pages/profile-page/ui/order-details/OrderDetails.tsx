import {
  formatOrderDate,
  formatOrderPrice,
  getOrderStatusLabel,
  useOrderItems,
  type Order,
} from '@/entities/order';
import { useProducts } from '@/entities/product';
import { FeedbackMessage, Loader } from '@/shared/ui';

import styles from './OrderDetails.module.css';

type OrderDetailsProps = {
  order: Order;
};

export const OrderDetails = ({ order }: OrderDetailsProps) => {
  const { items, status } = useOrderItems(order.id);

  const { products } = useProducts();

  const isLoading = status === 'idle' || status === 'loading';

  const orderProducts = items.map((item) => {
    const product = products.find((product) => product.id === item.productId);

    return {
      id: item.id,
      title: product?.title,
      quantity: item.quantity,
      price: item.price,
    };
  });

  return (
    <div className={styles.orderDetails}>
      <span className={styles.orderNumber}>#{order.number}</span>
      <span className={styles.status}>{getOrderStatusLabel(order.status)}</span>

      <div className={styles.itemsSection}>
        <h3 className={styles.itemsTitle}>Состав заказа</h3>
        <div className={styles.itemsContent}>
          {isLoading && <Loader />}
          {status === 'failed' && <FeedbackMessage message="Не удалось загрузить состав заказа" />}
          {status === 'succeeded' && !items.length && (
            <FeedbackMessage message="Состав заказа пока пуст :(" />
          )}
          {status === 'succeeded' && !!orderProducts.length && (
            <ul className={styles.itemsList}>
              {orderProducts.map((product) => {
                const productTotal =
                  (Math.round(product.price * 100) * product.quantity) / 100;

                return (
                  <li key={product.id} className={styles.itemRow}>
                    <span className={styles.itemTitle}>{product.title}</span>
                    <span className={styles.itemPrice}>
                      {product.quantity} × {formatOrderPrice(product.price)}
                    </span>
                    <span className={styles.itemTotal}>{formatOrderPrice(productTotal)}</span>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>

      <div className={styles.summary}>
        <div className={styles.summaryItem}>
          <span className={styles.label}>Создан:</span>
          <span className={styles.value}>{formatOrderDate(order.createdAt)}</span>
        </div>
        <div className={styles.summaryItem}>
          <span className={styles.label}>Сумма заказа:</span>
          <span className={styles.value}>{formatOrderPrice(order.totalPrice)}</span>
        </div>
      </div>
    </div>
  );
};
