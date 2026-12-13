import { ProductCard } from '@/features/products/ui';

import type { ProductDTO } from '@/features/products/services/products.types';

import pinkTreasureJewelImage from '@/assets/images/pink-treasure-jewel.png';
import styles from './CatalogList.module.css';

type CatalogListProps = {
  products: ProductDTO[];
};

export const CatalogList = ({ products }: CatalogListProps) => {
  return (
    <section className={styles.listSection}>
      {products.length > 0 ? (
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
      ) : (
        <p className={styles.emptyMessage}>По вашему запросу ничего не найдено :(</p>
      )}
    </section>
  );
};
