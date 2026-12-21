import { createSlice } from '@reduxjs/toolkit';

import type { Cart } from '../services/cart.types';

import { addCartItem, fetchCart, removeCartItem, updateCartItem } from './cartThunk';

type CartStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

type CartState = {
  currentCart: Cart | null;
  status: CartStatus;
  error: string | null;
};

const initialState: CartState = {
  currentCart: null,
  status: 'idle',
  error: null,
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    clearCart: (state) => {
      state.currentCart = null;
      state.status = 'idle';
      state.error = null;
    },
    clearCurrentCart: (state) => {
      state.currentCart = null;
      state.status = 'succeeded';
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.currentCart = action.payload;
        state.status = 'succeeded';
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload ?? 'Unknown error';
      })

      .addCase(addCartItem.pending, (state) => {
        state.error = null;
      })
      .addCase(addCartItem.fulfilled, (state, action) => {
        state.currentCart = action.payload;
        state.status = 'succeeded';
      })
      .addCase(addCartItem.rejected, (state, action) => {
        state.error = action.payload ?? 'Failed to add item to cart';
      })

      .addCase(updateCartItem.pending, (state) => {
        state.error = null;
      })
      .addCase(updateCartItem.fulfilled, (state, action) => {
        state.currentCart = action.payload;
        state.status = 'succeeded';
      })
      .addCase(updateCartItem.rejected, (state, action) => {
        state.error = action.payload ?? 'Failed to update cart item';
      })

      .addCase(removeCartItem.pending, (state) => {
        state.error = null;
      })
      .addCase(removeCartItem.fulfilled, (state, action) => {
        state.currentCart = action.payload;
        state.status = 'succeeded';
      })
      .addCase(removeCartItem.rejected, (state, action) => {
        state.error = action.payload ?? 'Failed to remove item from cart';
      });
  },
});

export const { clearCart, clearCurrentCart } = cartSlice.actions;
export default cartSlice.reducer;
