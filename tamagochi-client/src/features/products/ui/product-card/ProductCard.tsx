import { BasketIcon, HeartIcon } from '@/assets/icons';
import styles from './ProductCard.module.css';

type ProductCardProps = {
  image: string;
  name: string;
  price: string;
  series: string;
};

export const ProductCard = ({ image, name, price, series }: ProductCardProps) => {
  return (
    <div className={styles.productCard}>
      <div className={styles.productMedia}>
        <img className={styles.productImage} src={image} alt={name} draggable="false" />
        <button
          className={styles.favoriteButton}
          type="button"
          aria-label={`Добавить ${name} в избранное`}>
          <HeartIcon />
        </button>
        <span className={`${styles.hitBadge} ${styles.productHitBadge}`}>HIT</span>
      </div>

      <div className={styles.productDescription}>
        <p className={styles.productSeries}>Серия: {series}</p>
        <h3 className={styles.productName}>“{name}”</h3>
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
