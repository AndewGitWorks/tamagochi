import { NavLink } from 'react-router';

import { BasketIcon, HeartIcon, ProfileIcon } from '@/assets/icons';
import { AnimatedLogo, IconButton } from '@/shared/ui';

import styles from './Header.module.css';

const menuItems = [
  { path: '/catalog', label: 'Каталог' },
  { path: '/about-us', label: 'О нас' },
  { path: '/contacts', label: 'Контакты' },
  { path: '/news', label: 'Новости' },
];

const actionItems = [
  { path: '/profile', label: 'Профиль', Icon: ProfileIcon },
  { path: '/favourites', label: 'Избранное', Icon: HeartIcon },
  { path: '/cart', label: 'Корзина', Icon: BasketIcon },
];

export const Header = () => {
  return (
    <header className={styles.header}>
      <AnimatedLogo to="/" className={styles.logo} end />

      <nav className={styles.navigation} aria-label="Основная навигация">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `${styles.navigationLink} ${isActive ? styles.navigationLinkActive : ''}`
            }>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <nav className={styles.actions} aria-label="Навигация пользователя">
        {actionItems.map(({ path, label, Icon }) => (
          <IconButton key={path} to={path} label={label}>
            <Icon />
          </IconButton>
        ))}
      </nav>
    </header>
  );
};
