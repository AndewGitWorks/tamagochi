import { axiosApi } from '@/shared/api';

import type {
  LoginRequestDTO,
  LoginResponseDTO,
  RefreshResponseDTO,
  RegistrationRequestDTO,
  RegistrationResponseDTO,
} from './auth.types';

export const loginRequest = async (credentials: LoginRequestDTO) => {
  const res = await axiosApi.post<LoginResponseDTO>('/login', credentials);
  return res;
};

export const registrationRequest = async (credentials: RegistrationRequestDTO) => {
  const res = await axiosApi.post<RegistrationResponseDTO>('/register', credentials);
  return res;
};

export const refreshRequest = async () => {
  const res = await axiosApi.post<RefreshResponseDTO>('/refresh');
  return res;
};
