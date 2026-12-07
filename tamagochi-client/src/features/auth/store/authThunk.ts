import { createAsyncThunk } from '@reduxjs/toolkit';

import { refreshRequest } from '../services/authService';

import { tokenStorage } from '@/shared/utils/tokenStorage';

export const restoreSession = createAsyncThunk(
  'auth/restoreSession',
  async (_, { rejectWithValue }) => {
    try {
      const tokens = await refreshRequest();

      tokenStorage.setAccessToken(tokens.access_token);

      return true;
    } catch {
      tokenStorage.clearAccessToken();
      return rejectWithValue('Session expired or invalid');
    }
  },
);
