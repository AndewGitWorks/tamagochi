import { Link } from 'react-router';

import { BasketIcon, HeartIcon } from '@/assets/icons';

import styles from './ProductCard.module.css';

type ProductCardProps = {
  productId: number;
  image: string;
  name: string;
  price: string;
  series: string;
};

export const ProductCard = ({ productId, image, name, price, series }: ProductCardProps) => {
  return (
    <div className={styles.productCard}>
      <div className={styles.productMedia}>
        <Link to={`/products/${productId}`}>
          <img className={styles.productImage} src={image} alt={name} draggable="false" />
        </Link>
        <button
          className={styles.favoriteButton}
          type="button"
          aria-label={`Добавить ${name} в избранное`}>
          <HeartIcon />
        </button>
        <span className={`${styles.hitBadge} ${styles.productHitBadge}`}>HIT</span>
      </div>

      <div className={styles.productDescription}>
        <Link to={`/products/${productId}`} className={styles.productLink}>
          <p className={styles.productSeries}>Серия: {series}</p>
          <h3 className={styles.productName}>“{name}”</h3>
        </Link>
      </div>

      <div className={styles.productActions}>
        <p className={styles.productPrice}>{price}</p>
        <button
          className={styles.cartButton}
          type="button"
          aria-label={`Добавить ${name} в корзину`}>
          <BasketIcon />
        </button>
      </div>
    </div>
  );
};
