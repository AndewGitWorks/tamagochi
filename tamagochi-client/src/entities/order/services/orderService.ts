import type { AxiosRequestConfig } from 'axios';

import { axiosApi } from '@/shared/api';

import type { OrderDTO, OrdersQueryParams } from './order.types';

import { mapOrderDto } from './order.mapper';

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
