import type { RegistrationPayload, RegistrationRequestDTO } from './auth.types';

export const mapRegistrationToDto = (payload: RegistrationPayload): RegistrationRequestDTO => {
  return {
    login: payload.login,
    name: payload.name,
    surname: payload.surname,
    email: payload.email,
    phone_number: payload.phoneNumber,
    password: payload.password,
  };
};
