import { createAsyncThunk } from '@reduxjs/toolkit';

import type { FavouritesQueryParams } from '../services/favourites.types';

import { addFavourites, getFavourites, removeFavourites } from '../services/favouritesService';

export const fetchFavourites = createAsyncThunk<
  number[],
  FavouritesQueryParams,
  { rejectValue: string }
>('favourites/fetchFavourites', async (params, { rejectWithValue }) => {
  try {
    const items = await getFavourites(params);

    return items.map((item) => item.product_id);
  } catch {
    return rejectWithValue('Failed to load favourites');
  }
});

export const addToFavourites = createAsyncThunk<number, number, { rejectValue: string }>(
  'favourites/addToFavourites',
  async (productId, { rejectWithValue }) => {
    try {
      const res = await addFavourites(productId);
      return res.product_id;
    } catch {
      return rejectWithValue('Failed to add to favourites');
    }
  },
);

export const removeFromFavourites = createAsyncThunk<void, number, { rejectValue: string }>(
  'favourites/removeFromFavourites',
  async (productId, { rejectWithValue }) => {
    try {
      const res = await removeFavourites(productId);
      return res;
    } catch {
      return rejectWithValue('Failed to delete from favourites');
    }
  },
);
