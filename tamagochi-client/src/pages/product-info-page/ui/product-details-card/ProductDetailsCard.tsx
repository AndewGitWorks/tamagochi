import { Accordion, Button, IconButton } from '@/shared/ui';

import { HeartIcon } from '@/assets/icons';
import pinkTreasureJewelImage from '@/assets/images/pink-treasure-jewel.png';
import styles from './ProductDetailsCard.module.css';
import type { ProductDTO } from '@/features/products/services/products.types';

type ProductDetailsCardProps = {
  product: ProductDTO;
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
            <span className={styles.specValue}>{product.seria_title}</span>
          </li>
          <li className={styles.specsItem}>
            <span className={styles.specLabel}>Цвет:</span>
            <span className={styles.specValue}>{product.specifications?.color ?? 'Не указан'}</span>
          </li>
        </ul>
      ),
    },
  ];

  return (
    <div className={styles.productDetailsCard}>
      <img src={pinkTreasureJewelImage} alt={product.title} className={styles.cardImage} />
      <div className={styles.productDetails}>
        <div className={styles.productHeader}>
          <h2 className={styles.productTitle}>“{product.title}”</h2>
          <span className={styles.hitBadge}>HIT</span>
        </div>

        <p className={styles.productSeries}>Серия: {product.seria_title}</p>

        <p className={styles.productBio}>{product.bio}</p>

        <Accordion items={accordionItems} defaultExpanded={0} />
        <div className={styles.detailsCardFooter}>
          <div className={styles.productActions}>
            <Button title="Добавить в корзину" className={styles.addCartBtn} />
            <IconButton label="Добавить в избранное">
              <HeartIcon />
            </IconButton>
          </div>
          <span className={styles.productPrice}>{Math.round(Number(product.price ?? 0))} ₽</span>
        </div>
      </div>
    </div>
  );
};
