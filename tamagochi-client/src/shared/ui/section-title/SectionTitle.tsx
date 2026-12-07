import type { ReactNode } from 'react';

import styles from './SectionTitle.module.css';

type SectionTitleProps = {
  id: string;
  leading: ReactNode;
  title: string;
};

export const SectionTitle = ({ id, leading, title }: SectionTitleProps) => {
  return (
    <div className={styles.sectionTitle}>
      <span className={styles.leading} aria-hidden="true">
        {leading}
      </span>
      <h2 className={styles.title} id={id}>
        {title}
      </h2>
    </div>
  );
};
