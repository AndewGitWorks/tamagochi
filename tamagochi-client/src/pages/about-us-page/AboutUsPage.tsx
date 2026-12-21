import { ArrowRightIcon } from '@/assets/icons';
import aboutUsImage from '@/assets/images/happy-tamagotchi.webp';
import { LinkButton } from '@/shared/ui';

import styles from './AboutUsPage.module.css';

export const AboutUsPage = () => {
  return (
    <section className={styles.aboutUsPage}>
      <h1 className={styles.pageTitle}>О нас</h1>

      <div className={styles.content}>
        <div className={styles.description}>
          <h2 className={styles.title}>
            Помнишь своего
            <span>первого тамагочи?</span>
          </h2>

          <p className={styles.text}>
            Мы собрали в одном магазине три серии Tamagotchi. Здесь можно найти
            знакомую модель из детства или выбрать своего первого цифрового питомца.
          </p>

          <LinkButton className={styles.catalogLink} to="/catalog">
            Перейти в каталог
            <ArrowRightIcon />
          </LinkButton>
        </div>

        <img
          className={styles.image}
          src={aboutUsImage}
          alt="Персонажи Tamagotchi"
        />
      </div>
    </section>
  );
};
