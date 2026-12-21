import { formatOrderPrice } from '@/entities/order';

import styles from './CartSummary.module.css';

type CartSummaryItem = {
  id: number;
  title: string;
  quantity: number;
};

type CartSummaryProps = {
  items: CartSummaryItem[];
  totalPrice: number;
  onCheckout: () => void;
};

export const CartSummary = ({ items, totalPrice, onCheckout }: CartSummaryProps) => {
  return (
    <aside className={styles.cartSummary}>
      <h2 className={styles.title}>Ваш заказ</h2>

      <ul className={styles.itemsList}>
        {items.map((item) => (
          <li key={item.id} className={styles.item}>
            <span>{item.title}</span>
            <span className={styles.itemQuantity}>x{item.quantity}</span>
          </li>
        ))}
      </ul>

      <div className={styles.total}>
        <span>Итого</span>
        <span>{formatOrderPrice(totalPrice)}</span>
      </div>

      <button className={styles.checkoutButton} type="button" onClick={onCheckout}>
        <span>Оформить заказ</span>
        <span className={styles.arrow}>→</span>
      </button>

      <p className={styles.addressHint}>Укажите адрес на следующем шаге</p>
    </aside>
  );
};
