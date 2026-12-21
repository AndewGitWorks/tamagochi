import { createAsyncThunk } from '@reduxjs/toolkit';

import type { Product, ProductsQueryParams } from '../services/products.types';

import { getProductImageRequest, getProductsRequest } from '../services/productsService';

export const fetchProducts = createAsyncThunk<
  Product[],
  ProductsQueryParams,
  { rejectValue: string }
>('products/fetchProducts', async (params, { rejectWithValue }) => {
  try {
    const products = await getProductsRequest(params);

    const productsRequests = products.map(async (product) => {
      const images = await getProductImageRequest(product.id);

      return {
        ...product,
        imageUrl: images[0] ?? null,
      };
    });

    const productsWithImages = await Promise.all(productsRequests);

    return productsWithImages;
  } catch {
    return rejectWithValue('Failed to load products');
  }
});
