import { useEffect } from 'react';

import { SuccessOrderIcon } from '@/assets/icons';
import { Modal } from '@/shared/ui';

import styles from './CheckoutSuccess.module.css';

type CheckoutSuccessProps = {
  onClose: () => void;
};

export const CheckoutSuccess = ({ onClose }: CheckoutSuccessProps) => {
  useEffect(() => {
    const timerId = window.setTimeout(onClose, 5000);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [onClose]);

  return (
    <Modal
      className={styles.successModal}
      title="Спасибо за заказ!"
      showHeader={false}
      onClose={onClose}>
      <div className={styles.content}>
        <SuccessOrderIcon className={styles.icon} />
        <h2 className={styles.title}>Спасибо за заказ!</h2>
        <p className={styles.description}>
          Это окно закроется автоматически через 5 секунд
        </p>
        <div className={styles.progress} />
      </div>
    </Modal>
  );
};
