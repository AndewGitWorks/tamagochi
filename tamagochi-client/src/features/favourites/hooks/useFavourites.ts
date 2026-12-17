import { useProducts } from '@/entities/product';
import { useAppSelector } from '@/shared/store/hooks';

export const useFavourites = () => {
  const { products, status: productsStatus } = useProducts();

  const favouritesIds = useAppSelector((state) => state.favourites.ids);
  const favouritesStatus = useAppSelector((state) => state.favourites.status);

  const favouritesProducts = products.filter((product) => favouritesIds.includes(product.id));

  const status =
    productsStatus === 'failed' || favouritesStatus === 'failed'
      ? 'failed'
      : productsStatus === 'succeeded' && favouritesStatus === 'succeeded'
        ? 'succeeded'
        : 'loading';

  return {
    favouritesProducts,
    status,
  };
};
