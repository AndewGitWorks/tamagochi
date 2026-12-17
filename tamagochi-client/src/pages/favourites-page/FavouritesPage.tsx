import { ProductList } from '@/entities/product';
import { useFavourites } from '@/features/favourites';
import { FeedbackMessage, Loader } from '@/shared/ui';

import styles from './FavouritesPage.module.css';

export const FavouritesPage = () => {
  const { favouritesProducts, status } = useFavourites();

  if (status === 'loading') {
    return <Loader />;
  }

  if (status === 'failed') {
    return <FeedbackMessage message="Не удалось загрузить избранное" />;
  }

  return (
    <section className={styles.favouritesPage}>
      <div className={styles.favouritesPageHeader}>
        <h2 className={styles.pageTitle}>Избранные</h2>
      </div>
      <ProductList products={favouritesProducts} emptyMessage="В избранном пока ничего нет :(" />
    </section>
  );
};
