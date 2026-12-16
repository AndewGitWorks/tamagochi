import type { AxiosRequestConfig } from 'axios';

import { axiosApi } from '@/shared/api';

import type { ProfileDTO, UpdateProfilePayload, UserDTO } from './user.types';

import { mapProfileDto, mapUserDto } from './user.mapper';

export const getCurrentUserRequest = async (config?: AxiosRequestConfig) => {
  const res = await axiosApi.get<UserDTO>('/users/me', config);

  return mapUserDto(res);
};

export const getProfileRequest = async (config?: AxiosRequestConfig) => {
  const res = await axiosApi.get<ProfileDTO>('/profiles/me', config);

  return mapProfileDto(res);
};

export const updateProfileRequest = async (
  payload: UpdateProfilePayload,
  config?: AxiosRequestConfig,
) => {
  const res = await axiosApi.put<ProfileDTO>('/profiles/me', payload, config);

  return mapProfileDto(res);
};
