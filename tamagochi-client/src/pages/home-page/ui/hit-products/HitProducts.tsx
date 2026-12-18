import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';

import { ProductsSlider, useProducts } from '@/entities/product';
import { FeedbackMessage, SectionTitle } from '@/shared/ui';

import 'react-loading-skeleton/dist/skeleton.css';

import styles from './HitProducts.module.css';

const SKELETON_COUNT = 4;

export const HitProducts = () => {
  const { products, status } = useProducts();
  const isLoading = status === 'idle' || status === 'loading';

  return (
    <section className={styles.hitProducts}>
      {isLoading && (
        <SkeletonTheme baseColor="var(--color-purple-shadow)" highlightColor="var(--color-purple)">
          <div className={styles.skeletonHeader}>
            <SectionTitle leading="HIT" title="Хиты Tamagotchi" />
            <Skeleton width={296} height={48} borderRadius={40} />
          </div>

          <div className={styles.skeletonTrack}>
            {Array.from({ length: SKELETON_COUNT }, (_, index) => (
              <div key={index} className={styles.skeletonCard}>
                <Skeleton
                  height="100%"
                  borderRadius="var(--border-radius-medium)"
                  containerClassName={styles.skeletonMedia}
                />
                <div className={styles.skeletonDescription}>
                  <Skeleton width="45%" height={24} />
                  <Skeleton width="80%" height={30} />
                  <Skeleton height={50} borderRadius={40} />
                </div>
              </div>
            ))}
          </div>
        </SkeletonTheme>
      )}

      {status === 'failed' && <FeedbackMessage message="Не удалось загрузить хиты" />}

      {status === 'succeeded' && (
        <ProductsSlider leading="HIT" title="Хиты Tamagotchi" products={products} />
      )}
    </section>
  );
};
