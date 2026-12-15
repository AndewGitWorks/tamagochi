import { createAsyncThunk } from '@reduxjs/toolkit';

import type { Product, ProductsQueryParams } from '../services/products.types';

import { getProductsRequest } from '../services/productsService';

export const fetchProducts = createAsyncThunk<
  Product[],
  ProductsQueryParams,
  { rejectValue: string }
>('products/fetchProducts', async (params, { rejectWithValue }) => {
  try {
    const res = await getProductsRequest(params);

    return res;
  } catch {
    return rejectWithValue('Failed to load products');
  }
});
