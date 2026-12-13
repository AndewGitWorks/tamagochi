import { useProducts } from '@/features/products/hooks/useProducts';
import { ProductsSlider } from '@/features/products/ui';

import styles from './ProductRecommendation.module.css';

type ProductRecommandationProps = {
  series: string;
  productId: number;
};

export const ProductRecommendation = ({ series, productId }: ProductRecommandationProps) => {
  const { products } = useProducts();

  const filteredProducts = products.filter(
    (pr) => pr.seria_title === series && pr.id !== productId,
  );

  if (filteredProducts.length === 0 || !series) return null;

  return (
    <div className={styles.recommendation}>
      <ProductsSlider title={`Из серии: ${series}`} products={filteredProducts} />
    </div>
  );
};
