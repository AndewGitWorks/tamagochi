import { createSlice } from '@reduxjs/toolkit';

import { fetchProducts } from './productsThunk';

import type { ProductDTO } from '../services/products.types';

type ProductsStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

type ProductsState = {
  items: ProductDTO[];
  status: ProductsStatus;
  error: string | null;
};

const initialState: ProductsState = {
  items: [],
  status: 'idle',
  error: null,
};

export const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload ?? 'Unknown error';
      });
  },
});

export default productsSlice.reducer;
