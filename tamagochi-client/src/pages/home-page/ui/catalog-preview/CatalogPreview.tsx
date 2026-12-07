import { LinkButton, SectionTitle } from '@/shared/ui';
import { CatalogCard } from './CatalogCard';

import { CatalogIcon } from '@/assets/icons';
import connectionImage from '@/assets/images/catalog-connection.png';
import originalImage from '@/assets/images/catalog-original.png';
import paradiseImage from '@/assets/images/catalog-paradise.png';
import styles from './CatalogPreview.module.css';

const catalogItems = [
  {
    description: 'Серия игрушек, которая была создана в 1998 году',
    image: originalImage,
    title: 'Original',
  },
  {
    description: 'Играйте вместе, обменивайтесь подарками',
    image: connectionImage,
    title: 'Connection',
  },
  {
    description: 'Исследуйте мир на разных уровнях с тамагочи',
    image: paradiseImage,
    title: 'Paradise',
  },
];

export const CatalogPreview = () => {
  return (
    <section className={styles.catalogPreview} aria-labelledby="catalog-preview-title">
      <div className={styles.catalogHeader}>
        <SectionTitle
          id="catalog-preview-title"
          leading={<CatalogIcon className={styles.catalogIcon} />}
          title="Каталог"
        />
        <LinkButton className={styles.catalogButton} to="/catalog">
          Перейти в каталог
        </LinkButton>
      </div>

      <div className={styles.catalogGrid}>
        {catalogItems.map((item) => (
          <CatalogCard
            key={item.title}
            description={item.description}
            image={item.image}
            title={item.title}
          />
        ))}
      </div>
    </section>
  );
};
