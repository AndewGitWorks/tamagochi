import { Link } from 'react-router';

import { ArrowLeftIcon } from '@/assets/icons';

import styles from './Hero.module.css';

type PromoBannerProps = {
  className: string;
  date: string;
  dateTime: string;
  image: string;
  label: string;
  tag: string;
  title: string;
};

export const PromoBanner = ({
  className,
  date,
  dateTime,
  image,
  label,
  tag,
  title,
}: PromoBannerProps) => {
  return (
    <Link to="/catalog" className={`${styles.promoBanner} ${className}`} aria-label={label}>
      <img className={styles.promoImage} src={image} />
      <time className={styles.promoDate} dateTime={dateTime}>
        {date}
      </time>
      <span className={styles.promoTag}>{tag}</span>
      <span className={styles.promoTitle}>{title}</span>
      <span className={styles.promoArrow}>
        <ArrowLeftIcon />
      </span>
    </Link>
  );
};
