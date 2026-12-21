import { configureStore } from '@reduxjs/toolkit';

import { cartReducer } from '@/entities/cart';
import { productsReducer } from '@/entities/product';
import { authReducer } from '@/features/auth';
import { favouritesReducer } from '@/features/favourites';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    products: productsReducer,
    favourites: favouritesReducer,
  },
  devTools: true,
});

declare global {
  type RootState = ReturnType<typeof store.getState>;
  type AppDispatch = typeof store.dispatch;
}
