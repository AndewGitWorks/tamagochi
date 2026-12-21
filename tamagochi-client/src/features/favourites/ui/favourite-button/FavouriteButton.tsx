import clsx from 'clsx';
import { useState } from 'react';
import { useNavigate } from 'react-router';

import { HeartIcon } from '@/assets/icons';
import { useAppDispatch, useAppSelector } from '@/shared/store/hooks';
import { IconButton } from '@/shared/ui';

import { addToFavourites, removeFromFavourites } from '../../store/favouritesThunk';
import styles from './FavouriteButton.module.css';

type FavouriteButtonProps = {
  productId: number;
  productName: string;
  variant?: 'card' | 'details' | 'cart';
};

export const FavouriteButton = ({
  productId,
  productName,
  variant = 'card',
}: FavouriteButtonProps) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const authStatus = useAppSelector((state) => state.auth.authStatus);
  const isFavourite = useAppSelector((state) => state.favourites.ids.includes(productId));
  const [isPending, setIsPending] = useState(false);

  const label = isFavourite
    ? `Удалить ${productName} из избранного`
    : `Добавить ${productName} в избранное`;

  const handleClick = async () => {
    if (authStatus !== 'authenticated') {
      navigate('/login');
      return;
    }

    if (isPending) return;

    setIsPending(true);
    try {
      if (isFavourite) {
        await dispatch(removeFromFavourites(productId));
      } else {
        await dispatch(addToFavourites(productId));
      }
    } finally {
      setIsPending(false);
    }
  };

  if (variant === 'details') {
    return (
      <IconButton
        label={label}
        onClick={handleClick}
        disabled={isPending}
        className={clsx(styles.favouriteIconButton, { [styles.active]: isFavourite })}>
        <HeartIcon />
      </IconButton>
    );
  }

  if (variant === 'cart') {
    return (
      <button
        className={clsx(styles.cartFavouriteButton, { [styles.active]: isFavourite })}
        type="button"
        aria-label={label}
        disabled={isPending}
        onClick={handleClick}>
        <HeartIcon />
      </button>
    );
  }

  return (
    <button
      className={clsx(styles.favouriteButton, { [styles.active]: isFavourite })}
      type="button"
      aria-label={label}
      disabled={isPending}
      onClick={handleClick}>
      <HeartIcon />
    </button>
  );
};
