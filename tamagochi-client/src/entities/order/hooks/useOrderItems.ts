import axios from 'axios';
import { useEffect, useState } from 'react';

import type { OrderItem } from '../services/order.types';

import { getOrderItemsRequest } from '../services/orderService';

type OrderItemsStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

export const useOrderItems = (orderId: number) => {
  const [items, setItems] = useState<OrderItem[]>([]);
  const [status, setStatus] = useState<OrderItemsStatus>('idle');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadOrderItems = async () => {
      try {
        setItems([]);
        setStatus('loading');
        setError(null);

        const orderItems = await getOrderItemsRequest(orderId, {
          signal: controller.signal,
        });

        if (controller.signal.aborted) return;

        setItems(orderItems);
        setStatus('succeeded');
      } catch (err: unknown) {
        if (axios.isCancel(err) || controller.signal.aborted) return;

        setItems([]);
        setError(err instanceof Error ? err.message : 'Failed to load order items');
        setStatus('failed');
      }
    };

    loadOrderItems();

    return () => {
      controller.abort();
    };
  }, [orderId]);

  return { items, status, error };
};
