import { Outlet } from 'react-router';

import { Footer } from '@/app/layouts/app-layout/components/footer';
import { Header } from '@/app/layouts/app-layout/components/header';

import styles from './AppLayout.module.css';

export const AppLayout = () => {
  return (
    <div className={styles.layout}>
      <div className={styles.pageContainer}>
        <Header />
        <main>
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
};
