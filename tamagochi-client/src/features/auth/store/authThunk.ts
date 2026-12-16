import { createAsyncThunk } from '@reduxjs/toolkit';

import { tokenStorage } from '@/shared/utils/tokenStorage';

import { logoutRequest, refreshRequest } from '../services/authService';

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

export const logout = createAsyncThunk<void, void, { rejectValue: string }>(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      await logoutRequest();
    } catch {
      return rejectWithValue('Failed to logout');
    } finally {
      tokenStorage.clearAccessToken();
    }
  },
);
