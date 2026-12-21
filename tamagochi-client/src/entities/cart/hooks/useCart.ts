import { useEffect } from 'react';

import { useAppDispatch, useAppSelector } from '@/shared/store/hooks';

import { fetchCart } from '../store/cartThunk';

export const useCart = () => {
  const dispatch = useAppDispatch();

  const currentCart = useAppSelector((state) => state.cart.currentCart);
  const status = useAppSelector((state) => state.cart.status);
  const error = useAppSelector((state) => state.cart.error);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchCart());
    }
  }, [dispatch, status]);

  return { currentCart, status, error };
};
