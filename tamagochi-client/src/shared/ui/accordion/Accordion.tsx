import clsx from 'clsx';
import { useState, type ReactNode } from 'react';

import { AccordionArrow } from '@/assets/icons';

import styles from './Accordion.module.css';

type AccordionItem = {
  title: string;
  content: ReactNode;
};

type AccordionProps = {
  items: AccordionItem[];
  defaultExpanded?: number | null;
};

export const Accordion = ({ items, defaultExpanded = null }: AccordionProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultExpanded);

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className={styles.accordionWrapper}>
      {items.map((item, index) => (
        <div key={item.title} className={styles.accordionItem}>
          <button type="button" className={styles.accordionBtn} onClick={() => handleToggle(index)}>
            <span className={styles.accordionTitle}>
              {item.title}
            </span>
            <AccordionArrow
              className={clsx(styles.accordionArrow, {
                [styles.expanded]: openIndex === index,
                [styles.collapsed]: openIndex !== index,
              })}
            />
          </button>
          {openIndex === index && <div className={styles.itemDescription}>{item.content}</div>}
        </div>
      ))}
    </div>
  );
};
