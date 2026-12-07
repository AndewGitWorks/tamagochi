import { TextField } from '@/shared/ui';

import { ClearIcon, SearchIcon } from '@/assets/icons';
import styles from './CatalogSearch.module.css';

type CatalogSearchProps = {
  value: string;
  onChange: (value: string) => void;
};

export const CatalogSearch = ({ value, onChange }: CatalogSearchProps) => {
  return (
    <div className={styles.search}>
      <TextField
        className={styles.inputSearch}
        type="search"
        value={value}
        placeholder="Поиск..."
        aria-label="Поиск товаров"
        onChange={(event) => onChange(event.target.value)}
        endAdornment={
          value.length > 0 ? (
            <button
              className={styles.clearButton}
              type="button"
              aria-label="Очистить поиск"
              onClick={() => onChange('')}>
              <ClearIcon />
            </button>
          ) : (
            <span className={styles.icon}>
              <SearchIcon />
            </span>
          )
        }
      />
    </div>
  );
};
