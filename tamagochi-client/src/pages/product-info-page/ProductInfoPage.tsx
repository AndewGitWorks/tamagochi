import { Navigate, useParams } from 'react-router';

import { ProductDetailsCard, useProduct } from '@/entities/product';
import { Divider, Loader } from '@/shared/ui';

import styles from './ProductInfoPage.module.css';
import { ProductRecommendation } from './ui/product-recommendation';

export const ProductInfoPage = () => {
  const { productId } = useParams();

  const numericId = Number(productId);
  const { product, status } = useProduct(numericId);

  if (status === 'loading' || status === 'idle') {
    return <Loader />;
  }

  if (!product || status === 'failed') {
    return <Navigate to="/404" replace />;
  }

  return (
    <div className={styles.productInfoPage}>
      <ProductDetailsCard product={product} />
      <Divider color="var(--color-purple)" />
      <ProductRecommendation series={product.seriesTitle} productId={numericId} />
    </div>
  );
};
