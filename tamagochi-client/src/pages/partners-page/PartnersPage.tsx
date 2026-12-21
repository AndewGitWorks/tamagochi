import { ArrowRightIcon } from '@/assets/icons';
import partnersImage from '@/assets/images/tamagotchis.webp';

import styles from './PartnersPage.module.css';

export const PartnersPage = () => {
  return (
    <section className={styles.partnersPage}>
      <h1 className={styles.pageTitle}>Партнерам</h1>

      <div className={styles.content}>
        <div className={styles.description}>
          <h2 className={styles.title}>
            Есть идея для
            <span>общего проекта?</span>
          </h2>

          <p className={styles.text}>
            Хочешь снять обзор новой серии, провести встречу коллекционеров или нарисовать
            набор стикеров с питомцами? Давай обсудим идею.
          </p>

          <a
            className={styles.ideaLink}
            href="mailto:tamagotchi@yandex.ru?subject=Предложение о сотрудничестве">
            Предложить идею
            <ArrowRightIcon />
          </a>
        </div>

        <div className={styles.imageWrapper}>
          <img
            className={styles.image}
            src={partnersImage}
            alt="Персонажи Tamagotchi"
          />
        </div>
      </div>
    </section>
  );
};
