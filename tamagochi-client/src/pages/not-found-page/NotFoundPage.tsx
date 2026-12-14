import tamagotchisImage from '@/assets/images/tamagotchis.webp';
import { LinkButton } from '@/shared/ui';

import styles from './NotFoundPage.module.css';

export const NotFoundPage = () => {
  return (
    <section className={styles.notFoundPage}>
      <div className={styles.header}>
        <p className={styles.code}>404</p>
        <h1 className={styles.title}>Страница не найдена</h1>
        <p className={styles.subtitle}>
          Похоже, этот тамагочи сбежал или такой страницы больше нет.
        </p>
      </div>

      <div className={styles.imageWrapper}>
        <img src={tamagotchisImage} alt="Персонажи Тамагочи" />
      </div>

      <div className={styles.actions}>
        <LinkButton to="/">
          <span>На главную</span>
        </LinkButton>
        <LinkButton to="/catalog">
          <span>В каталог</span>
        </LinkButton>
      </div>
    </section>
  );
};
