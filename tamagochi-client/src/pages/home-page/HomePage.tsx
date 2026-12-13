import styles from './HomePage.module.css';
import { CatalogPreview, Hero, HitProducts } from './ui';

export const HomePage = () => {
  return (
    <div className={styles.homePage}>
      <Hero />
      <HitProducts />
      <CatalogPreview />
    </div>
  );
};
