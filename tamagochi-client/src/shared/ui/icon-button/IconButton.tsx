import type { ButtonHTMLAttributes, ReactNode } from 'react';
import type { NavLinkProps } from 'react-router';

import { NavLink } from 'react-router';

import styles from './IconButton.module.css';

type IconButtonBaseProps = {
  children: ReactNode;
  className?: string;
  label: string;
};

type IconButtonLinkProps = IconButtonBaseProps &
  Omit<NavLinkProps, 'aria-label' | 'children' | 'className'>;

type IconButtonButtonProps = IconButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label' | 'children' | 'className'> & {
    to?: never;
  };

type IconButtonProps = IconButtonLinkProps | IconButtonButtonProps;

const isLink = (props: IconButtonProps): props is IconButtonLinkProps => 'to' in props;

export const IconButton = (props: IconButtonProps) => {
  if (!isLink(props)) {
    const { children, className, label, type = 'button', ...buttonProps } = props;

    return (
      <button
        {...buttonProps}
        type={type}
        aria-label={label}
        className={[styles.iconButton, className].filter(Boolean).join(' ')}>
        <span className={styles.icon} aria-hidden="true">
          {children}
        </span>
      </button>
    );
  }

  const { children, className, label, ...linkProps } = props;

  return (
    <NavLink
      {...linkProps}
      aria-label={label}
      className={({ isActive }) =>
        [styles.iconButton, isActive && styles.iconButtonActive, className]
          .filter(Boolean)
          .join(' ')
      }>
      <span className={styles.icon} aria-hidden="true">
        {children}
      </span>
    </NavLink>
  );
};
