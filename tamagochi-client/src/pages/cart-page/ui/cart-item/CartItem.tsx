import { useState } from 'react';

import type { Product } from '@/entities/product';

import { BinIcon } from '@/assets/icons';
import productPlaceholderImage from '@/assets/images/product-placeholder.png';
import { removeCartItem, type CartItem as CartItemType } from '@/entities/cart';
import { formatOrderPrice } from '@/entities/order';
import { AddToCartButton } from '@/features/cart';
import { FavouriteButton } from '@/features/favourites';
import { useAppDispatch } from '@/shared/store/hooks';

import styles from './CartItem.module.css';

type CartItemProps = {
  item: CartItemType;
  product: Product;
};

export const CartItem = ({ item, product }: CartItemProps) => {
  const dispatch = useAppDispatch();
  const [isPending, setIsPending] = useState(false);

  const itemTotal = item.price * item.quantity;

  const handleRemove = async () => {
    if (isPending) return;

    setIsPending(true);
    try {
      await dispatch(removeCartItem(item.id));
    } finally {
      setIsPending(false);
    }
  };

  return (
    <li className={styles.cartItem}>
      <img
        className={styles.productImage}
        src={product.imageUrl ?? productPlaceholderImage}
        alt={product.title}
      />

      <div className={styles.productInfo}>
        <div>
          <p className={styles.productSeries}>Серия {product.seriesTitle}</p>
          <h3 className={styles.productTitle}>{product.title}</h3>
        </div>

        <div className={styles.productControls}>
          <div className={styles.quantityControl}>
            <AddToCartButton
              productId={product.id}
              productName={product.title}
              variant="details"
            />
          </div>
          <span className={styles.unitPrice}>{formatOrderPrice(item.price)} / шт.</span>
        </div>
      </div>

      <div className={styles.itemSummary}>
        <span className={styles.itemTotal}>{formatOrderPrice(itemTotal)}</span>

        <div className={styles.itemActions}>
          <FavouriteButton productId={product.id} productName={product.title} variant="cart" />
          <button
            className={styles.removeButton}
            type="button"
            aria-label={`Удалить ${product.title} из корзины`}
            disabled={isPending}
            onClick={handleRemove}>
            <BinIcon />
          </button>
        </div>
      </div>
    </li>
  );
};
