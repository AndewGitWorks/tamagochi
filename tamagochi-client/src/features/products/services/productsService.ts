import { axiosApi } from '@/shared/api';

import type { ProductsResponseDTO } from './products.types';

export const getProductsRequest = async () => {
  const res = await axiosApi.get<ProductsResponseDTO>('/products');

  return res;
};
