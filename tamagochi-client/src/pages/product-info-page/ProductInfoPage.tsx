import { useProduct } from '@/features/products/hooks/useProduct';
import { useParams } from 'react-router';

import styles from './ProductInfoPage.module.css';
import { ProductDetailsCard, ProductRecommendation } from './ui';
import { Divider, Loader } from '@/shared/ui';

export const ProductInfoPage = () => {
  const { productId } = useParams();
  const numericId = Number(productId);
  const { product, status } = useProduct(Number(numericId));

  // TODO:
  // реализовать страницу 404 notFoundPage.
  // чуть позднее сделать реализацию скелетенов (либу подтянуть какую-то)

  // Реализовать страницу NotFoundPage при редиректе, если productId при Number(productId) === Number(undefined) === NaN, то редирект на 404-page-not-found

  if (isNaN(numericId)) {
    // TODO: сделать редирект на 404
    // + то же самое для status === 'error'
    return;
  }

  if (status === 'loading' || status === 'idle') {
    return <Loader />;
  }

  if (!product) return null;

  return (
    <div className={styles.productInfoPage}>
      <ProductDetailsCard product={product} />
      <Divider color="var(--color-purple)" />
      <ProductRecommendation series={product?.seria_title} productId={numericId} />
    </div>
  );
};
