import { BasketIcon } from '@/assets/icons';
import { IconButton } from '@/shared/ui';

import { useCart } from '../../hooks/useCart';
import styles from './CartButton.module.css';

export const CartButton = () => {
  const { currentCart } = useCart();

  const itemsCount =
    currentCart?.items.reduce((total, item) => {
      return total + item.quantity;
    }, 0) ?? 0;

  const label = itemsCount > 0 ? `Корзина, товаров: ${itemsCount}` : 'Корзина';

  return (
    <IconButton to="/cart" label={label} className={styles.cartButton}>
      <BasketIcon />
      {itemsCount > 0 && <span className={styles.badge}>{itemsCount}</span>}
    </IconButton>
  );
};
