import { configureStore } from '@reduxjs/toolkit';

import { productsReducer } from '@/entities/product';
import { authReducer } from '@/features/auth';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productsReducer,
  },
  devTools: true,
});

declare global {
  type RootState = ReturnType<typeof store.getState>;
  type AppDispatch = typeof store.dispatch;
}
