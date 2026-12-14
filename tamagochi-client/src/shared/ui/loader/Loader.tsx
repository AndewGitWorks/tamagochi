import tamagotchiImage from '@/assets/images/picmix.com_2526098.webp';

import styles from './Loader.module.css';

export const Loader = () => {
  return (
    <div className={styles.loaderWrapper}>
      <img className={styles.tamagotchi} src={tamagotchiImage} alt="loader" />
    </div>
  );
};
