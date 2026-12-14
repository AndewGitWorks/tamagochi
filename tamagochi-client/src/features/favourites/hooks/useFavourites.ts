import { useProducts } from '@/entities/product';
import { useAppSelector } from '@/shared/store/hooks';

export const useFavourites = () => {
  const { products } = useProducts();

  const favouritesIds = useAppSelector((state) => state.favourites.ids);

  const favouritesProducts = products.filter((product) => favouritesIds.includes(product.id));

  return {
    favouritesProducts,
  };
};
