import clsx from 'clsx';

import styles from './QuantityControl.module.css';

type QuantityControlProps = {
  quantity: number;
  productName: string;
  className?: string;
  disabled?: boolean;
  onIncrease: () => void;
  onDecrease: () => void;
};

export const QuantityControl = ({
  quantity,
  productName,
  className,
  disabled = false,
  onIncrease,
  onDecrease,
}: QuantityControlProps) => {
  return (
    <div className={clsx(styles.quantityControl, className)}>
      <button
        className={styles.button}
        type="button"
        aria-label={`Увеличить количество ${productName}`}
        disabled={disabled}
        onClick={onIncrease}>
        +
      </button>
      <span className={styles.quantity}>{quantity}</span>
      <button
        className={styles.button}
        type="button"
        aria-label={`Уменьшить количество ${productName}`}
        disabled={disabled}
        onClick={onDecrease}>
        −
      </button>
    </div>
  );
};
