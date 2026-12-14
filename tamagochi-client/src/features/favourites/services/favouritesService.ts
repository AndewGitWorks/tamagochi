import { axiosApi } from '@/shared/api';

import type { Favourite, FavouritesQueryParams } from './favourites.types';

export const getFavourites = async (params: FavouritesQueryParams) => {
  const res = await axiosApi.get<Favourite[]>('/likes', { params });

  return res;
};

export const addFavourites = async (productId: number) => {
  const res = await axiosApi.post<Favourite>(`/likes/${productId}`);

  return res;
};

export const removeFavourites = async (productId: number) => {
  const res = await axiosApi.delete<void>(`/likes/${productId}`);

  return res;
};
