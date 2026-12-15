export type LoginRequestDTO = {
  login: string;
  password: string;
};

export type AccessTokenResponseDTO = {
  access_token: string;
  access_expires_at: string;
  refresh_expires_at: string;
  token_type: 'Bearer';
};

export type LoginResponseDTO = AccessTokenResponseDTO;

export type RegistrationRequestDTO = {
  login: string;
  name: string;
  surname: string;
  email: string;
  phone_number: string;
  password: string;
};

export type RegistrationPayload = {
  login: string;
  name: string;
  surname: string;
  email: string;
  phoneNumber: string;
  password: string;
};

export type RegistrationResponseDTO = AccessTokenResponseDTO;

export type RefreshResponseDTO = AccessTokenResponseDTO;
