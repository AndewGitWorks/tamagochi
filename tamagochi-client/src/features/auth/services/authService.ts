import { axiosApi } from '@/shared/api';

import type {
  LoginRequestDTO,
  LoginResponseDTO,
  RefreshResponseDTO,
  RegistrationPayload,
  RegistrationResponseDTO,
} from './auth.types';

import { mapRegistrationToDto } from './auth.mapper';

export const loginRequest = async (credentials: LoginRequestDTO) => {
  const res = await axiosApi.post<LoginResponseDTO>('/login', credentials);
  return res;
};

export const registrationRequest = async (credentials: RegistrationPayload) => {
  const dtoData = mapRegistrationToDto(credentials);

  const res = await axiosApi.post<RegistrationResponseDTO>('/register', dtoData);
  return res;
};

export const refreshRequest = async () => {
  const res = await axiosApi.post<RefreshResponseDTO>('/refresh');
  return res;
};

export const logoutRequest = async () => {
  await axiosApi.post<void>('/logout');
};
