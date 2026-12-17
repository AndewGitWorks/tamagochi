import { useState } from 'react';

import { ProductList, useProducts } from '@/entities/product';
import { FeedbackMessage, Loader } from '@/shared/ui';

import styles from './CatalogPage.module.css';
import { CatalogSearch } from './ui/catalog-search/CatalogSearch';

export const CatalogPage = () => {
  const { products, status } = useProducts();
  const [searchValue, setSearchValue] = useState('');

  if (status === 'idle' || status === 'loading') {
    return <Loader />;
  }

  if (status === 'failed') {
    return <FeedbackMessage message="Не удалось загрузить каталог" />;
  }

  const normalizedSearch = searchValue.trim().toLowerCase();

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(normalizedSearch),
  );

  return (
    <section className={styles.catalogPage}>
      <div className={styles.catalogPageHeader}>
        <h2 className={styles.pageTitle}>Каталог</h2>
        <CatalogSearch onChange={setSearchValue} value={searchValue} />
      </div>
      <ProductList
        products={filteredProducts}
        emptyMessage="По вашему запросу ничего не найдено :("
      />
    </section>
  );
};
