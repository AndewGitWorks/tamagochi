import type { AxiosRequestConfig } from 'axios';

import { axiosApi } from '@/shared/api';

import type {
  CheckoutOrderPayload,
  OrderDTO,
  OrderItemDTO,
  OrdersQueryParams,
  PaymentOrderPayload,
} from './order.types';

import {
  mapCheckoutOrderPayload,
  mapOrderDto,
  mapOrderItemDto,
  mapPaymentOrderPayload,
} from './order.mapper';

export const getOrdersRequest = async (
  params: OrdersQueryParams,
  config?: AxiosRequestConfig,
) => {
  const orders = await axiosApi.get<OrderDTO[]>('/orders', {
    ...config,
    params,
  });

  return orders.map(mapOrderDto);
};

export const getOrderItemsRequest = async (
  orderId: number,
  config?: AxiosRequestConfig,
) => {
  const items = await axiosApi.get<OrderItemDTO[]>(`/orders/${orderId}/items`, config);

  return items.map(mapOrderItemDto);
};

export const checkoutOrderRequest = async (payload: CheckoutOrderPayload) => {
  const order = await axiosApi.post<OrderDTO>(
    '/cart/checkout',
    mapCheckoutOrderPayload(payload),
  );

  return mapOrderDto(order);
};

export const paymentOrderRequest = async (payload: PaymentOrderPayload) => {
  const order = await axiosApi.post<OrderDTO>(
    `/orders/${payload.orderId}/payment`,
    mapPaymentOrderPayload(payload),
  );

  return mapOrderDto(order);
};
