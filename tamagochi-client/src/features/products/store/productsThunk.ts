import { createAsyncThunk } from '@reduxjs/toolkit';

import { getProductsRequest } from '../services/productsService';

import type { ProductsResponseDTO } from '../services/products.types';

export const fetchProducts = createAsyncThunk<ProductsResponseDTO, void, { rejectValue: string }>(
  'products/fetchProducts',
  async (_, { rejectWithValue }) => {
    try {
      const res = await getProductsRequest();

      return res;
    } catch {
      return rejectWithValue('Failed to load products');
    }
  },
);
