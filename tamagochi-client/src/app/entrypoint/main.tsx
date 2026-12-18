import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { RouterProvider } from 'react-router';

import { router } from '@/app/router';
import { store } from '@/app/store/store';
import { setUnauthenticated } from '@/features/auth';
import { setUnauthorizedHandler } from '@/shared/api';
import 'react-loading-skeleton/dist/skeleton.css';

import '@/app/styles/index.css';

setUnauthorizedHandler(() => {
  store.dispatch(setUnauthenticated());
});

const root = createRoot(document.getElementById('root')!);

root.render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
);
