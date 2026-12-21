import { createAsyncThunk } from '@reduxjs/toolkit';

import type { Product, ProductsQueryParams } from '../services/products.types';

import { getProductImageRequest, getProductsRequest } from '../services/productsService';

const tryLoadImageUrl = async (productId: number) => {
  try {
    const images = await getProductImageRequest(productId);

    return images[0] ?? null;
  } catch {
    return null;
  }
};

export const fetchProducts = createAsyncThunk<
  Product[],
  ProductsQueryParams,
  { rejectValue: string }
>('products/fetchProducts', async (params, { rejectWithValue }) => {
  try {
    const products = await getProductsRequest(params);

    const productsRequest = products.map(async (product) => ({
      ...product,
      imageUrl: await tryLoadImageUrl(product.id),
    }));

    const productsWithImages = await Promise.all(productsRequest);

    return productsWithImages;
  } catch {
    return rejectWithValue('Failed to load products');
  }
});
