import { Link } from 'react-router';

import { ArrowRightIcon } from '@/assets/icons';
import contactsImage from '@/assets/images/working-tamagotchi.webp';

import styles from './ContactsPage.module.css';

export const ContactsPage = () => {
  return (
    <section className={styles.contactsPage}>
      <h1 className={styles.pageTitle}>Контакты</h1>

      <div className={styles.content}>
        <img
          className={styles.image}
          src={contactsImage}
          alt="Персонаж Tamagotchi за работой"
        />

        <div className={styles.description}>
          <h2 className={styles.title}>Напиши нам</h2>

          <a className={styles.email} href="mailto:tamagotchi@yandex.ru">
            tamagotchi@yandex.ru
          </a>

          <p className={styles.text}>
            Поможем выбрать модель или разобраться с заказом. Если ты уже оформил заказ,
            укажи в письме его номер из профиля.
          </p>

          <Link className={styles.partnersLink} to="/partners">
            Предложить сотрудничество
            <ArrowRightIcon />
          </Link>
        </div>
      </div>
    </section>
  );
};
