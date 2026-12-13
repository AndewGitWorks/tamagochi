import type { ButtonHTMLAttributes } from 'react';

import styles from './Button.module.css';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  title: string;
};

export const Button = ({ title, className, ...props }: ButtonProps) => {
  return (
    <>
      <button
        {...props}
        className={[styles.button, className].filter(Boolean).join(' ')}>
        <span className={styles.buttonTitle}>{title}</span>
      </button>
    </>
  );
};
