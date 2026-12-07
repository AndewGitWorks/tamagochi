import { Link } from 'react-router';

import { AnimatedLogo } from '@/shared/ui';

import styles from './Footer.module.css';

const catalogLinks = [
  { label: 'Original', path: '/catalog' },
  { label: 'Connection', path: '/catalog' },
  { label: 'Paradise', path: '/catalog' },
];

const aboutLinks = [
  { label: 'Партнёрам', path: '/partners' },
  { label: 'Галерея', path: '/gallery' },
];

type FooterColumnProps = {
  links: typeof catalogLinks;
  title: string;
  titlePath: string;
};

const FooterColumn = ({ links, title, titlePath }: FooterColumnProps) => {
  return (
    <div className={styles.navigationColumn}>
      <h2 className={styles.navigationTitle}>
        <Link to={titlePath}>{title}</Link>
      </h2>
      <ul className={styles.navigationLinks}>
        {links.map((link) => (
          <li key={link.label}>
            <Link className={styles.navigationLink} to={link.path}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerTop}>
          <AnimatedLogo className={styles.footerLogo} to="/" end />

          <nav className={styles.navigation} aria-label="Навигация в подвале">
            <FooterColumn links={catalogLinks} title="Каталог" titlePath="/catalog" />
            <FooterColumn links={aboutLinks} title="О нас" titlePath="/about-us" />
            <h2 className={styles.navigationTitle}>
              <Link to="/contacts">Контакты</Link>
            </h2>
          </nav>
        </div>

        <hr className={styles.divider} aria-hidden="true" />

        <div className={styles.footerBottom}>
          <p>©2021–2025 ООО Тамагочи. Все права защищены.</p>
          <Link className={styles.privacyLink} to="/privacy-policy">
            Политика конфиденциальности
          </Link>
        </div>
      </div>
    </footer>
  );
};
