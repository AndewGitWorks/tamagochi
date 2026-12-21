import productPlaceholderImage from '@/assets/images/product-placeholder.png';
import { AddToCartButton } from '@/features/cart';
import { FavouriteButton } from '@/features/favourites';
import { Accordion } from '@/shared/ui';

import type { Product } from '../../services/products.types';

import styles from './ProductDetailsCard.module.css';

type ProductDetailsCardProps = {
  product: Product;
};

export const ProductDetailsCard = ({ product }: ProductDetailsCardProps) => {
  const accordionItems = [
    {
      title: 'Описание',
      content: <p className={styles.descriptionText}>{product.description}</p>,
    },
    {
      title: 'Характеристики',
      content: (
        <ul className={styles.specsList}>
          <li className={styles.specsItem}>
            <span className={styles.specLabel}>Коллекция:</span>
            <span className={styles.specValue}>{product.seriesTitle}</span>
          </li>
          <li className={styles.specsItem}>
            <span className={styles.specLabel}>Цвет:</span>
            <span className={styles.specValue}>{product.specifications.color ?? 'Не указан'}</span>
          </li>
          <li className={styles.specsItem}>
            <span className={styles.specLabel}>Рекомендуемый возраст:</span>
            <span className={styles.specValue}>
              {product.specifications.recommendedAge ?? 'Не указан'}
            </span>
          </li>
          <li className={styles.specsItem}>
            <span className={styles.specLabel}>Комплектация:</span>
            <span className={styles.specValue}>
              {product.specifications.includedComponents ?? 'Не указана'}
            </span>
          </li>
        </ul>
      ),
    },
  ];

  return (
    <div className={styles.productDetailsCard}>
      <img
        src={product.imageUrl ?? productPlaceholderImage}
        alt={product.title}
        className={styles.cardImage}
      />
      <div className={styles.productDetails}>
        <div className={styles.productHeader}>
          <h2 className={styles.productTitle}>“{product.title}”</h2>
          <span className={styles.hitBadge}>HIT</span>
        </div>

        <p className={styles.productSeries}>Серия: {product.seriesTitle}</p>

        <p className={styles.productBio}>{product.bio}</p>

        <Accordion items={accordionItems} defaultExpanded={0} />
        <div className={styles.detailsCardFooter}>
          <div className={styles.productActions}>
            <AddToCartButton
              variant="details"
              productId={product.id}
              productName={product.title}
            />
            <FavouriteButton variant="details" productId={product.id} productName={product.title} />
          </div>
          <span className={styles.productPrice}>{Math.round(product.price)} ₽</span>
        </div>
      </div>
    </div>
  );
};
