import { useProduct } from '@/features/products/hooks/useProduct';
import { useParams } from 'react-router';

import styles from './ProductInfoPage.module.css';
import { Divider, Loader } from '@/shared/ui';
import { ProductDetailsCard, ProductRecommendation } from '@/features/products/ui';

export const ProductInfoPage = () => {
  const { productId } = useParams();
  const numericId = Number(productId);
  const { product, status } = useProduct(numericId);

  // TODO:
  // реализовать страницу 404 notFoundPage.
  // чуть позднее сделать реализацию скелетенов (либу подтянуть какую-то)

  // Реализовать страницу NotFoundPage при редиректе, если productId при Number(productId) === Number(undefined) === NaN, то редирект на 404-page-not-found

  if (status === 'loading' || status === 'idle') {
    return <Loader />;
  }

  if (isNaN(numericId) || status === 'failed' || !product) {
    // TODO: сделать редирект на 404
    return null;
  }

  return (
    <div className={styles.productInfoPage}>
      <ProductDetailsCard product={product} />
      <Divider color="var(--color-purple)" />
      <ProductRecommendation series={product.seria_title} productId={numericId} />
    </div>
  );
};
