import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

import type { AddCartItemPayload, Cart, UpdateCartItemPayload } from '../services/cart.types';

import {
  addCartItemRequest,
  getCartRequest,
  removeCartItemRequest,
  updateCartItemRequest,
} from '../services/cartService';

export const fetchCart = createAsyncThunk<Cart | null, void, { rejectValue: string }>(
  'cart/fetchCart',
  async (_, { rejectWithValue }) => {
    try {
      return await getCartRequest();
    } catch (error: unknown) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        return null;
      }

      return rejectWithValue('Failed to load cart');
    }
  },
);

export const addCartItem = createAsyncThunk<Cart, AddCartItemPayload, { rejectValue: string }>(
  'cart/addCartItem',
  async (payload, { rejectWithValue }) => {
    try {
      return await addCartItemRequest(payload);
    } catch {
      return rejectWithValue('Failed to add item to cart');
    }
  },
);

export const updateCartItem = createAsyncThunk<
  Cart,
  UpdateCartItemPayload,
  { rejectValue: string }
>('cart/updateCartItem', async (payload, { rejectWithValue }) => {
  try {
    return await updateCartItemRequest(payload);
  } catch {
    return rejectWithValue('Failed to update cart item');
  }
});

export const removeCartItem = createAsyncThunk<Cart, number, { rejectValue: string }>(
  'cart/removeCartItem',
  async (itemId, { rejectWithValue }) => {
    try {
      return await removeCartItemRequest(itemId);
    } catch {
      return rejectWithValue('Failed to remove item from cart');
    }
  },
);
