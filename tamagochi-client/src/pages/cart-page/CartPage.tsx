import { useState } from 'react';
import { Link } from 'react-router';

import { ArrowLeftIcon } from '@/assets/icons';
import { useCart } from '@/entities/cart';
import { useProducts } from '@/entities/product';
import { useAccount } from '@/entities/user';
import {
  CheckoutModal,
  CheckoutSuccess,
  useCheckout,
  type CheckoutFields,
} from '@/features/cart';
import { FeedbackMessage, Loader } from '@/shared/ui';

import styles from './CartPage.module.css';
import { CartItem } from './ui/cart-item/CartItem';
import { CartSummary } from './ui/cart-summary/CartSummary';

export const CartPage = () => {
  const [checkoutTotal, setCheckoutTotal] = useState<number | null>(null);

  const { currentCart, status: cartStatus } = useCart();
  const { products, status: productsStatus } = useProducts();
  const { user, profile, status: accountStatus } = useAccount();
  const { status: checkoutStatus, handleCheckout } = useCheckout();

  const isLoading =
    cartStatus === 'idle' ||
    cartStatus === 'loading' ||
    productsStatus === 'idle' ||
    productsStatus === 'loading' ||
    accountStatus === 'idle' ||
    accountStatus === 'loading';

  const hasError =
    cartStatus === 'failed' || productsStatus === 'failed' || accountStatus === 'failed';

  const itemsCount =
    currentCart?.items.reduce((total, item) => {
      return total + item.quantity;
    }, 0) ?? 0;

  const cartItems =
    currentCart?.items.flatMap((item) => {
      const product = products.find((product) => product.id === item.productId);

      return product ? [{ item, product }] : [];
    }) ?? [];

  const handleCheckoutSubmit = async (fields: CheckoutFields) => {
    const deliveryAddress = [
      fields.address.trim(),
      fields.apartment.trim() && `кв. ${fields.apartment.trim()}`,
      fields.floor.trim() && `этаж ${fields.floor.trim()}`,
      fields.intercom.trim() && `домофон ${fields.intercom.trim()}`,
    ]
      .filter(Boolean)
      .join(', ');

    try {
      await handleCheckout(deliveryAddress);
    } catch {
      return;
    }
  };

  return (
    <section className={styles.cartPage}>
      <div className={styles.cartPageHeader}>
        <div className={styles.titleWrapper}>
          <h2 className={styles.pageTitle}>Корзина</h2>
          <span className={styles.divider}>|</span>
          <span className={styles.itemsCount}>{itemsCount} шт.</span>
        </div>

        <Link className={styles.catalogLink} to="/catalog">
          <ArrowLeftIcon />
          Вернуться в каталог
        </Link>
      </div>

      {isLoading && <Loader />}
      {hasError && <FeedbackMessage message="Не удалось загрузить корзину" />}
      {!isLoading && !hasError && !cartItems.length && (
        <FeedbackMessage message="Корзина пока пуста :(" />
      )}
      {!isLoading && !hasError && !!currentCart && !!cartItems.length && (
        <div className={styles.cartContent}>
          <ul className={styles.itemsList}>
            {cartItems.map(({ item, product }) => (
              <CartItem key={item.id} item={item} product={product} />
            ))}
          </ul>

          <CartSummary
            items={cartItems.map(({ item, product }) => ({
              id: item.id,
              title: product.title,
              quantity: item.quantity,
            }))}
            totalPrice={currentCart.order.totalPrice}
            onCheckout={() => setCheckoutTotal(currentCart.order.totalPrice)}
          />
        </div>
      )}

      {checkoutTotal !== null && user && profile && checkoutStatus !== 'succeeded' && (
        <CheckoutModal
          fullName={`${user.name} ${user.surname}`}
          phoneNumber={user.phoneNumber}
          address={profile.address}
          totalPrice={checkoutTotal}
          onClose={() => setCheckoutTotal(null)}
          onSubmit={handleCheckoutSubmit}
        />
      )}
      {checkoutTotal !== null && checkoutStatus === 'succeeded' && (
        <CheckoutSuccess onClose={() => setCheckoutTotal(null)} />
      )}
    </section>
  );
};
