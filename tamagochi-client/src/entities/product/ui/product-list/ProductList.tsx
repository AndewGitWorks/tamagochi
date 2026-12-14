import pinkTreasureJewelImage from '@/assets/images/pink-treasure-jewel.webp';

import type { ProductDTO } from '../../services/products.types';

import { ProductCard } from '../product-card';
import styles from './ProductList.module.css';

type ProductListProps = {
  products: ProductDTO[];
  emptyMessage?: string;
};

export const ProductList = ({
  products,
  emptyMessage = 'Ничего не найдено :(',
}: ProductListProps) => {
  if (!products.length) {
    return (
      <div className={styles.productList}>
        <p className={styles.emptyMessage}>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className={styles.productList}>
      <ul className={styles.listWrapper}>
        {products.map((product) => (
          <li key={product.id} className={styles.listItem}>
            <ProductCard
              productId={product.id}
              image={pinkTreasureJewelImage}
              name={product.title}
              price={product.price}
              series={product.seria_title}
            />
          </li>
        ))}
      </ul>
    </div>
  );
};
