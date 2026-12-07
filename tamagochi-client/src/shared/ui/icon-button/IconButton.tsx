import { NavLink, type NavLinkProps } from 'react-router';

import type { ReactNode } from 'react';

import styles from './IconButton.module.css';

type IconButtonProps = Omit<NavLinkProps, 'children' | 'className'> & {
  children: ReactNode;
  label: string;
};

export const IconButton = ({ children, label, ...props }: IconButtonProps) => {
  return (
    <NavLink
      {...props}
      aria-label={label}
      className={({ isActive }) =>
        `${styles.iconButton} ${isActive ? styles.iconButtonActive : ''}`
      }>
      <span className={styles.icon} aria-hidden="true">
        {children}
      </span>
    </NavLink>
  );
};
