import { createBrowserRouter } from 'react-router';

import { store } from '@/app/store/store';
import { restoreSession } from '@/features/auth';
import { CartPage } from '@/pages/cart-page';
import { CatalogPage } from '@/pages/catalog-page';
import { FavouritesPage } from '@/pages/favourites-page';
import { HomePage } from '@/pages/home-page';
import { LoginPage } from '@/pages/login-page';
import { NotFoundPage } from '@/pages/not-found-page';
import { ProductInfoPage } from '@/pages/product-info-page';
import { ProfilePage } from '@/pages/profile-page';
import { RegistrationPage } from '@/pages/registration-page';
import { Loader } from '@/shared/ui';

import { AppLayout } from '../layouts';
import { AnonymousRoute, ProtectedRoute } from './guards';

export const router = createBrowserRouter([
  {
    loader: async () => {
      const state = store.getState();

      if (state.auth.authStatus === 'initializing') {
        await store.dispatch(restoreSession());
      }
    },
    HydrateFallback: Loader,
    children: [
      {
        Component: AppLayout,
        children: [
          { index: true, Component: HomePage },
          { path: 'catalog', Component: CatalogPage },
          { path: 'about-us', element: null },
          { path: 'contacts', element: null },
          { path: 'news', element: null },
          { path: 'partners', element: null },
          { path: 'privacy-policy', element: null },

          { path: 'products/:productId', Component: ProductInfoPage },

          {
            Component: ProtectedRoute,
            children: [
              { path: 'profile', Component: ProfilePage },
              { path: 'favourites', Component: FavouritesPage },
              { path: 'cart', Component: CartPage },
            ],
          },

          { path: '404', Component: NotFoundPage },
          { path: '*', Component: NotFoundPage },
        ],
      },
      {
        Component: AnonymousRoute,
        children: [
          { path: '/login', Component: LoginPage },
          { path: '/registration', Component: RegistrationPage },
        ],
      },
    ],
  },
]);
