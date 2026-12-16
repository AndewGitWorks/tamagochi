import styles from './Loader.module.css';

export const Loader = () => {
  return (
    <div className={styles.loaderWrapper}>
      <span className={styles.wanderingEyes} role="status" aria-label="Загрузка">
        <span className={styles.eyes} aria-hidden="true">
          <span className={styles.eye} />
          <span className={styles.eye} />
        </span>
      </span>
    </div>
  );
};
