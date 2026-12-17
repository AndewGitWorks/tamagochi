import type { AxiosRequestConfig } from 'axios';

import { axiosApi } from '@/shared/api';

import type { OrderDTO, OrderItemDTO, OrdersQueryParams } from './order.types';

import { mapOrderDto, mapOrderItemDto } from './order.mapper';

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
