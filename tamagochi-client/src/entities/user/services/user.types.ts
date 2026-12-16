export type UserRole = 'USER' | 'ADMIN';

export type UserDTO = {
  id: number;
  name: string;
  surname: string;
  login: string;
  email: string;
  phone_number: string;
  version: number;
  role: UserRole;
};

export type User = {
  id: number;
  name: string;
  surname: string;
  login: string;
  email: string;
  phoneNumber: string;
  version: number;
  role: UserRole;
};

export type ProfileDTO = {
  id: number;
  user_id: number;
  bio: string;
  address: string;
  orders_count: number;
};

export type Profile = {
  id: number;
  userId: number;
  bio: string;
  address: string;
  ordersCount: number;
};

export type UpdateProfilePayload = {
  bio: string;
  address: string;
};
