import productPlaceholderImage from '@/assets/images/product-placeholder.png';
import { FeedbackMessage } from '@/shared/ui';

import type { Product } from '../../services/products.types';

import { ProductCard } from '../product-card';
import styles from './ProductList.module.css';

type ProductListProps = {
  products: Product[];
  emptyMessage?: string;
};

export const ProductList = ({
  products,
  emptyMessage = 'Ничего не найдено :(',
}: ProductListProps) => {
  if (!products.length) {
    return <FeedbackMessage message={emptyMessage} />;
  }

  return (
    <div className={styles.productList}>
      <ul className={styles.listWrapper}>
        {products.map((product) => (
          <li key={product.id} className={styles.listItem}>
            <ProductCard
              productId={product.id}
              image={product.imageUrl ?? productPlaceholderImage}
              name={product.title}
              price={product.price}
              series={product.seriesTitle}
            />
          </li>
        ))}
      </ul>
    </div>
  );
};
