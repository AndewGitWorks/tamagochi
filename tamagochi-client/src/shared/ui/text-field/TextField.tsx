import clsx from 'clsx';
import { useId, type InputHTMLAttributes, type ReactNode } from 'react';

import styles from './TextField.module.css';

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
  endAdornment?: ReactNode;
};

export const TextField = ({ label, error, endAdornment, className, ...props }: TextFieldProps) => {
  const generatedId = useId();
  const id = props.id || generatedId;

  return (
    <div className={styles.textFieldWrapper}>
      {label && (
        <div className={styles.labelWrapper}>
          <label htmlFor={id}>{label}:</label>
        </div>
      )}
      <div className={clsx(styles.inputWrapper, { [styles.error]: Boolean(error) })}>
        <input type="text" className={clsx(styles.input, className)} {...props} id={id} />
        {endAdornment && <div className={styles.endAdornment}>{endAdornment}</div>}
      </div>
      {error && <span className={styles.errorMessage}>{error}</span>}
    </div>
  );
};
