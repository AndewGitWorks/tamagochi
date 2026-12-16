import axios from 'axios';
import { useEffect, useState } from 'react';

import type { Order } from '../services/order.types';

import { getOrdersRequest } from '../services/orderService';

type OrdersStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

export const useOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [status, setStatus] = useState<OrdersStatus>('idle');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadOrders = async () => {
      try {
        setStatus('loading');
        setError(null);

        const ordersData = await getOrdersRequest(
          { limit: 100, offset: 0 },
          { signal: controller.signal },
        );

        setOrders(ordersData);
        setStatus('succeeded');
      } catch (err: unknown) {
        if (axios.isCancel(err)) return;

        setError(err instanceof Error ? err.message : 'Failed to load orders');
        setStatus('failed');
      }
    };

    loadOrders();

    return () => {
      controller.abort();
    };
  }, []);

  return { orders, status, error };
};
