import { useState } from 'react';
import { useNavigate } from 'react-router';

import { BasketIcon } from '@/assets/icons';
import { addCartItem, QuantityControl, removeCartItem, updateCartItem } from '@/entities/cart';
import { useAppDispatch, useAppSelector } from '@/shared/store/hooks';
import { Button } from '@/shared/ui';

import styles from './AddToCartButton.module.css';

type AddToCartButtonProps = {
  productId: number;
  productName: string;
  price?: number;
  variant?: 'card' | 'details';
};

export const AddToCartButton = ({
  productId,
  productName,
  price,
  variant = 'card',
}: AddToCartButtonProps) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const authStatus = useAppSelector((state) => state.auth.authStatus);
  const cartItem = useAppSelector((state) => {
    return state.cart.currentCart?.items.find((item) => item.productId === productId);
  });
  const [isPending, setIsPending] = useState(false);

  const handleIncrease = async () => {
    if (authStatus !== 'authenticated') {
      navigate('/login');
      return;
    }

    if (isPending) return;

    setIsPending(true);
    try {
      await dispatch(addCartItem({ productId, quantity: 1 }));
    } finally {
      setIsPending(false);
    }
  };

  const handleDecrease = async () => {
    if (!cartItem || isPending) return;

    setIsPending(true);
    try {
      if (cartItem.quantity === 1) {
        await dispatch(removeCartItem(cartItem.id));
      } else {
        await dispatch(
          updateCartItem({
            itemId: cartItem.id,
            quantity: cartItem.quantity - 1,
          }),
        );
      }
    } finally {
      setIsPending(false);
    }
  };

  if (cartItem) {
    return (
      <QuantityControl
        quantity={cartItem.quantity}
        productName={productName}
        className={variant === 'details' ? styles.detailsControl : undefined}
        disabled={isPending}
        onIncrease={handleIncrease}
        onDecrease={handleDecrease}
      />
    );
  }

  if (variant === 'details') {
    return (
      <Button
        title="Добавить в корзину"
        className={styles.detailsButton}
        disabled={isPending}
        onClick={handleIncrease}
      />
    );
  }

  return (
    <>
      <p className={styles.productPrice}>{price} ₽</p>
      <button
        className={styles.cartButton}
        type="button"
        aria-label={`Добавить ${productName} в корзину`}
        disabled={isPending}
        onClick={handleIncrease}>
        <BasketIcon />
      </button>
    </>
  );
};
