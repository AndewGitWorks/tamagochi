import { CatalogPreview, Hero, HitProducts } from './ui';

import styles from './HomePage.module.css';

export const HomePage = () => {
  return (
    <div className={styles.homePage}>
      <Hero />
      <HitProducts />
      <CatalogPreview />
    </div>
  );
};
