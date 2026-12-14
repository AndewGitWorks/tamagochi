import type { ButtonHTMLAttributes } from 'react';

import clsx from 'clsx';

import styles from './Button.module.css';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  title: string;
};

export const Button = ({ title, className, ...props }: ButtonProps) => {
  return (
    <>
      <button {...props} className={clsx(styles.button, className)}>
        <span className={styles.buttonTitle}>{title}</span>
      </button>
    </>
  );
};
