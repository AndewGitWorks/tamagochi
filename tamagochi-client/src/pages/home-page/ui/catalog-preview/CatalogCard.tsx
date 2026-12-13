import { Link } from 'react-router';

import { ArrowLeftIcon } from '@/assets/icons';

import styles from './CatalogPreview.module.css';

type CatalogCardProps = {
  description: string;
  image: string;
  title: string;
};

export const CatalogCard = ({ description, image, title }: CatalogCardProps) => {
  return (
    <Link className={styles.catalogCard} to="/catalog" aria-label={`Открыть серию ${title}`}>
      <img className={styles.cardImage} src={image} alt="" draggable="false" />
      <h3 className={styles.cardTitle}>“{title}”</h3>
      <p className={styles.cardDescription}>{description}</p>
      <span className={styles.cardArrow}>
        <ArrowLeftIcon />
      </span>
    </Link>
  );
};
