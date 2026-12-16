import axios from 'axios';
import { useEffect, useState } from 'react';

import type { Profile, UpdateProfilePayload, User } from '../services/user.types';

import {
  getCurrentUserRequest,
  getProfileRequest,
  updateProfileRequest,
} from '../services/userService';

type AccountStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

export const useAccount = () => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [status, setStatus] = useState<AccountStatus>('idle');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadAccount = async () => {
      try {
        setStatus('loading');
        setError(null);

        const [currentUser, currentProfile] = await Promise.all([
          getCurrentUserRequest({ signal: controller.signal }),
          getProfileRequest({ signal: controller.signal }),
        ]);

        setUser(currentUser);
        setProfile(currentProfile);
        setStatus('succeeded');
      } catch (err: unknown) {
        if (axios.isCancel(err)) return;

        setError(err instanceof Error ? err.message : 'Failed to load account');
        setStatus('failed');
      }
    };

    loadAccount();

    return () => {
      controller.abort();
    };
  }, []);

  const updateProfile = async (payload: UpdateProfilePayload) => {
    try {
      setStatus('loading');
      setError(null);

      const updatedProfile = await updateProfileRequest(payload);

      setProfile(updatedProfile);
      setStatus('succeeded');

      return updatedProfile;
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to update profile');
      setStatus('failed');

      throw err;
    }
  };

  return { user, profile, status, error, updateProfile };
};
