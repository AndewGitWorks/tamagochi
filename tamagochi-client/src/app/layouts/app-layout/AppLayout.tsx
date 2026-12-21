import { useEffect } from 'react';
import { Outlet, ScrollRestoration } from 'react-router';

import { Footer } from '@/app/layouts/app-layout/components/footer';
import { Header } from '@/app/layouts/app-layout/components/header';
import { clearCart } from '@/entities/cart';
import { clearFavourites, fetchFavourites } from '@/features/favourites';
import { useAppDispatch, useAppSelector } from '@/shared/store/hooks';

import styles from './AppLayout.module.css';

export const AppLayout = () => {
  const authStatus = useAppSelector((state) => state.auth.authStatus);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (authStatus === 'authenticated') {
      dispatch(fetchFavourites({ limit: 100, offset: 0 }));
    } else if (authStatus === 'unauthenticated') {
      dispatch(clearCart());
      dispatch(clearFavourites());
    }
  }, [authStatus, dispatch]);

  return (
    <div className={styles.layout}>
      <div className={styles.pageContainer}>
        <Header />
        <main className={styles.main}>
          <Outlet />
          <ScrollRestoration />
        </main>
      </div>
      <Footer />
    </div>
  );
};
