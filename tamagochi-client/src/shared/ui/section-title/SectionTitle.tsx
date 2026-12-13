import type { ReactNode } from 'react';

import styles from './SectionTitle.module.css';

type SectionTitleProps = {
  leading?: ReactNode;
  title: string;
};

export const SectionTitle = ({ leading, title }: SectionTitleProps) => {
  return (
    <div className={styles.sectionTitle}>
      {leading && (
        <span className={styles.leading} aria-hidden="true">
          {leading}
        </span>
      )}
      <h2 className={styles.title}>{title}</h2>
    </div>
  );
};
