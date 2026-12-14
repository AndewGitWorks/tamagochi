import { Link } from 'react-router';

import connectionBannerImage from '@/assets/images/left-small-bg.webp';
import tamagotchiImage from '@/assets/images/picmix.com_2526098.webp';
import saleBannerImage from '@/assets/images/top-right-small-bg.webp';
import { LinkButton } from '@/shared/ui';

import styles from './Hero.module.css';
import { PromoBanner } from './PromoBanner';

const collections = ['PARADISE', 'CONNECTION', 'ORIGINAL'];

export const Hero = () => {
  return (
    <section className={styles.heroSection} aria-labelledby="hero-title">
      <div className={styles.hero}>
        <h1 className={styles.heroTitle} id="hero-title">
          Tamagotchi “Paradise”
        </h1>

        <img
          className={styles.tamagotchi}
          src={tamagotchiImage}
          alt="Tamagotchi Paradise"
          draggable="false"
        />

        <PromoBanner
          className={styles.connectionBanner}
          date="03.09.2026"
          dateTime="2026-09-03"
          image={connectionBannerImage}
          label="Открыть серию Connection в каталоге"
          tag="NEW"
          title="Серия “Connection”"
        />

        <PromoBanner
          className={styles.saleBanner}
          date="12.09.2026"
          dateTime="2026-09-12"
          image={saleBannerImage}
          label="Открыть скидки до 50% в каталоге"
          tag="SALE"
          title="Скидки до 50%"
        />

        <div className={styles.descriptionCard}>
          <h2 className={styles.descriptionTitle}>Новая серия игрушек — “Paradise”</h2>
          <p className={styles.descriptionText}>
            Концепция миниатюрной планеты-питомника, в которой можно исследовать мир на
            разных уровнях с помощью системы зума и выращивать уникальных персонажей.
          </p>
          <LinkButton className={styles.catalogLink} to="/catalog">
            Перейти в каталог
          </LinkButton>
        </div>
      </div>

      <nav className={styles.collectionBar} aria-label="Серии Tamagotchi">
        {collections.map((collection) => (
          <Link key={collection} className={styles.collectionLink} to="/catalog">
            “{collection}”
          </Link>
        ))}
      </nav>
    </section>
  );
};
