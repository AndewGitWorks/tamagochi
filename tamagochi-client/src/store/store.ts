import { configureStore } from '@reduxjs/toolkit';

import { authReducer } from '@/features/auth/store';
import { productsReducer } from '@/features/products/store';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productsReducer,
  },
  devTools: true,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
