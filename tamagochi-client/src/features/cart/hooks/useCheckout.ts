import { useState } from 'react';

import { clearCurrentCart } from '@/entities/cart';
import {
  checkoutOrderRequest,
  paymentOrderRequest,
  type Order,
} from '@/entities/order';
import { useAppDispatch } from '@/shared/store/hooks';

type CheckoutStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

export const useCheckout = () => {
  const dispatch = useAppDispatch();

  const [order, setOrder] = useState<Order | null>(null);
  const [status, setStatus] = useState<CheckoutStatus>('idle');
  const [error, setError] = useState<string | null>(null);

  const payOrder = async (orderId: number) => {
    const paidOrder = await paymentOrderRequest({ orderId, approved: true });

    if (paidOrder.status !== 'PAID') {
      throw new Error('Failed to pay order');
    }

    setOrder(paidOrder);
    setStatus('succeeded');

    return paidOrder;
  };

  const handleCheckout = async (deliveryAddress: string) => {
    try {
      setStatus('loading');
      setError(null);

      const checkoutOrder = await checkoutOrderRequest({ deliveryAddress });

      setOrder(checkoutOrder);
      dispatch(clearCurrentCart());

      const paidOrder = await payOrder(checkoutOrder.id);

      return paidOrder;
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to checkout order');
      setStatus('failed');

      throw err;
    }
  };

  const handleRetryPayment = async () => {
    if (!order) return;

    try {
      setStatus('loading');
      setError(null);

      const paidOrder = await payOrder(order.id);

      return paidOrder;
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to pay order');
      setStatus('failed');

      throw err;
    }
  };

  return { order, status, error, handleCheckout, handleRetryPayment };
};
