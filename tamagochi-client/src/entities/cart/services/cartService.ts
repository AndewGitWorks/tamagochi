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
  const cart = await axiosApi.get<CartDTO>('/cart', config);

  return mapCartDto(cart);
};

export const addCartItemRequest = async (
  payload: AddCartItemPayload,
  config?: AxiosRequestConfig,
) => {
  const cart = await axiosApi.post<CartDTO>('/cart/items', mapAddCartItemPayload(payload), config);

  return mapCartDto(cart);
};

export const updateCartItemRequest = async (
  payload: UpdateCartItemPayload,
  config?: AxiosRequestConfig,
) => {
  const cart = await axiosApi.put<CartDTO>(
    `/cart/items/${payload.itemId}`,
    mapUpdateCartItemPayload(payload),
    config,
  );

  return mapCartDto(cart);
};

export const removeCartItemRequest = async (itemId: number) => {
  const cart = await axiosApi.delete<CartDTO>(`/cart/items/${itemId}`);

  return mapCartDto(cart);
};
