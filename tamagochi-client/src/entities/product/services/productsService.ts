import type { AxiosRequestConfig } from 'axios';

import { axiosApi } from '@/shared/api';

import { mapProductDto, mapProductImageDto } from './products.mapper';
import {
  type ProductImagesDTO,
  type ProductDTO,
  type ProductsQueryParams,
  type ProductsResponseDTO,
} from './products.types';

export const getProductsRequest = async (params: ProductsQueryParams) => {
  const res = await axiosApi.get<ProductsResponseDTO>('/products', { params });

  return res.map(mapProductDto);
};

export const getProductRequest = async (productId: number, config?: AxiosRequestConfig) => {
  const res = await axiosApi.get<ProductDTO>(`/products/${productId}`, config);

  return mapProductDto(res);
};

export const getProductImageRequest = async (productId: number, config?: AxiosRequestConfig) => {
  const images = await axiosApi.get<ProductImagesDTO>(`/products/${productId}/images`, config);

  return images.map(mapProductImageDto);
};
