import { useRef, useState } from 'react';
import { ArrowLeftIcon } from '@/assets/icons';
import type { ProductDTO } from '@/features/products/services/products.types';
import { ProductCard } from '@/features/products/ui';
import pinkTreasureJewelImage from '@/assets/images/pink-treasure-jewel.png';

import styles from './ProductsSlider.module.css';
import { SectionTitle } from '@/shared/ui';

type SliderProps = {
  leading?: string;
  title: string;
  products: ProductDTO[];
};

export const ProductsSlider = ({ leading, title, products }: SliderProps) => {
  const trackRef = useRef<HTMLUListElement>(null);

  const [isStart, setIsStart] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const handleScroll = () => {
    const track = trackRef.current;

    if (!track) return;

    setIsStart(track.scrollLeft <= 1);
    setIsEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 1);
  };

  const handlePrev = () => {
    trackRef.current?.scrollBy({ left: -trackRef.current.clientWidth, behavior: 'smooth' });
  };

  const handleNext = () => {
    trackRef.current?.scrollBy({ left: trackRef.current.clientWidth, behavior: 'smooth' });
  };

  return (
    <div className={styles.slider}>
      <div className={styles.sliderHeader}>
        <SectionTitle leading={leading} title={title} />

        {products.length > 4 && (
          <div className={styles.sliderControls} aria-label="Управление слайдером">
            <button
              className={styles.sliderButton}
              type="button"
              aria-label="Предыдущие товары"
              disabled={isStart}
              onClick={handlePrev}>
              <ArrowLeftIcon className={styles.sliderArrow} />
            </button>
            <button
              className={styles.sliderButton}
              type="button"
              aria-label="Следующие товары"
              disabled={isEnd || products.length <= 4}
              onClick={handleNext}>
              <ArrowLeftIcon className={`${styles.sliderArrow} ${styles.sliderArrowRight}`} />
            </button>
          </div>
        )}
      </div>

      <ul ref={trackRef} className={styles.sliderTrack} onScroll={handleScroll}>
        {products.map((product) => (
          <li key={product.id} className={styles.productSlide}>
            <ProductCard
              productId={product.id}
              image={pinkTreasureJewelImage}
              name={product.title}
              price={product.price}
              series={product.seria_title}
            />
          </li>
        ))}
      </ul>
    </div>
  );
};
