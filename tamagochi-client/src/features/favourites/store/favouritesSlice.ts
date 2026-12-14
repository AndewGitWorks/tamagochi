import { createSlice } from '@reduxjs/toolkit';

import { addToFavourites, fetchFavourites, removeFromFavourites } from './favouritesThunk';

type FavouritesStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

type FavouritesState = {
  ids: number[];
  status: FavouritesStatus;
  error: string | null;
};

const initialState: FavouritesState = {
  ids: [],
  status: 'idle',
  error: null,
};

export const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    clearFavourites: (state) => {
      state.ids = [];
      state.status = 'idle';
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFavourites.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchFavourites.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.ids = action.payload;
      })
      .addCase(fetchFavourites.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload ?? 'Failed to load favourites';
      })

      .addCase(addToFavourites.fulfilled, (state, action) => {
        state.error = null;
        if (!state.ids.includes(action.payload)) {
          state.ids.push(action.payload);
        }
      })
      .addCase(addToFavourites.rejected, (state, action) => {
        state.error = action.payload ?? 'Failed to add to favourites';
      })

      .addCase(removeFromFavourites.fulfilled, (state, action) => {
        state.error = null;
        state.ids = state.ids.filter((id) => id !== action.meta.arg);
      })
      .addCase(removeFromFavourites.rejected, (state, action) => {
        state.error = action.payload ?? 'Failed to delete from favourites';
      });
  },
});

export const { clearFavourites } = favouritesSlice.actions;
export default favouritesSlice.reducer;
