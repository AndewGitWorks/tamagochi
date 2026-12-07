import { axiosApi } from '@/shared/api';

import type { ProductsQueryParams, ProductsResponseDTO } from './products.types';

export const getProductsRequest = async (params: ProductsQueryParams) => {
  const res = await axiosApi.get<ProductsResponseDTO>('/products', { params });

  return res;
};
