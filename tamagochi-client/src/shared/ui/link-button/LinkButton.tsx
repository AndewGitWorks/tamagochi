import type { ReactNode } from 'react';

import { Link, type LinkProps } from 'react-router';

import styles from './LinkButton.module.css';

type LinkButtonProps = LinkProps & {
  children: ReactNode;
};

export const LinkButton = ({ children, className, ...props }: LinkButtonProps) => {
  return (
    <Link {...props} className={`${styles.linkButton} ${className ?? ''}`}>
      {children}
    </Link>
  );
};
