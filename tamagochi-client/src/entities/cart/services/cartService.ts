import type { AxiosRequestConfig } from 'axios';

import { axiosApi } from '@/shared/api';

import type {
  AddCartItemPayload,
  CartDTO,
  UpdateCartItemPayload,
} from './cart.types';

import {
  mapAddCartItemPayload,
  mapCartDto,
  mapUpdateCartItemPayload,
} from './cart.mapper';

export const getCartRequest = async (config?: AxiosRequestConfig) => {
  const res = await axiosApi.get<CartDTO>('/cart', config);

  return mapCartDto(res);
};

export const addCartItemRequest = async (
  payload: AddCartItemPayload,
  config?: AxiosRequestConfig,
) => {
  const res = await axiosApi.post<CartDTO>('/cart/items', mapAddCartItemPayload(payload), config);

  return mapCartDto(res);
};

export const updateCartItemRequest = async (
  payload: UpdateCartItemPayload,
  config?: AxiosRequestConfig,
) => {
  const res = await axiosApi.put<CartDTO>(
    `/cart/items/${payload.itemId}`,
    mapUpdateCartItemPayload(payload),
    config,
  );

  return mapCartDto(res);
};

export const removeCartItemRequest = async (itemId: number) => {
  const res = await axiosApi.delete<CartDTO>(`/cart/items/${itemId}`);

  return mapCartDto(res);
};
