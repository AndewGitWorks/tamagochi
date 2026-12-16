import type { Profile, ProfileDTO, User, UserDTO } from './user.types';

export const mapUserDto = (dto: UserDTO): User => {
  return {
    id: dto.id,
    name: dto.name,
    surname: dto.surname,
    login: dto.login,
    email: dto.email,
    phoneNumber: dto.phone_number,
    version: dto.version,
    role: dto.role,
  };
};

export const mapProfileDto = (dto: ProfileDTO): Profile => {
  return {
    id: dto.id,
    userId: dto.user_id,
    bio: dto.bio,
    address: dto.address,
    ordersCount: dto.orders_count,
  };
};
