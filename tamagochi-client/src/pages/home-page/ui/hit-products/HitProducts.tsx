import { ProductsSlider, useProducts } from '@/entities/product';

import styles from './HitProducts.module.css';

export const HitProducts = () => {
  const { products } = useProducts();

  return (
    <section className={styles.hitProducts}>
      <ProductsSlider leading="HIT" title="Хиты Tamagotchi" products={products} />
    </section>
  );
};
