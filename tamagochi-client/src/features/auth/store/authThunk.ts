import { createAsyncThunk } from '@reduxjs/toolkit';

import { tokenStorage } from '@/shared/utils/tokenStorage';

import { refreshRequest } from '../services/authService';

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
