import { createBrowserRouter } from 'react-router';

import { AppLayout } from '../layouts';
import { AnonymousRoute, ProtectedRoute } from './guards';
import { Loader } from '@/shared/ui';
import { LoginPage } from '@/pages/login-page';
import { RegistrationPage } from '@/pages/registration-page';
import { HomePage } from '@/pages/home-page';

import { store } from '@/store/store';
import { restoreSession } from '@/features/auth/store/authThunk';
import { CatalogPage } from '@/pages/catalog-page';
import { ProductInfoPage } from '@/pages/product-info-page';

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
              { path: 'profile', element: null },
              { path: 'favorites', element: null },
              { path: 'cart', element: null },
            ],
          },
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
