import { useEffect } from 'react';

import { useAppDispatch, useAppSelector } from '@/shared/store/hooks';

import { fetchProducts } from '../store/productsThunk';

export const useProducts = () => {
  const dispatch = useAppDispatch();

  const products = useAppSelector((state) => state.products.items);
  const status = useAppSelector((state) => state.products.status);
  const error = useAppSelector((state) => state.products.error);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts({ limit: 100, offset: 0 }));
    }
  }, [dispatch, status]);

  return { products, status, error };
};
