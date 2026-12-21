import { useEffect } from 'react';

import { useAppDispatch, useAppSelector } from '@/shared/store/hooks';

import { fetchCart } from '../store/cartThunk';

export const useCart = () => {
  const dispatch = useAppDispatch();

  const cart = useAppSelector((state) => state.cart.cart);
  const status = useAppSelector((state) => state.cart.status);
  const error = useAppSelector((state) => state.cart.error);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchCart());
    }
  }, [dispatch, status]);

  return { cart, status, error };
};
