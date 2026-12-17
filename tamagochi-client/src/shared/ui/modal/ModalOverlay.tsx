import styles from './ModalOverlay.module.css';

type ModalOverlayProps = {
  onClose: () => void;
};

export const ModalOverlay = ({ onClose }: ModalOverlayProps) => {
  return <div className={styles.modalOverlay} onClick={onClose} aria-hidden="true" />;
};
