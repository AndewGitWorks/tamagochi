import { useProducts } from '@/features/products/hooks/useProducts';

import styles from './HitProducts.module.css';
import { ProductsSlider } from '@/features/products/ui';

export const HitProducts = () => {
  const { products } = useProducts();

  return (
    <section className={styles.hitProducts}>
      <ProductsSlider leading="HIT" title="Хиты Tamagotchi" products={products} />
    </section>
  );
};
