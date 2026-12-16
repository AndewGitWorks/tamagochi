import type { Order, OrderDTO } from './order.types';

export const mapOrderDto = (dto: OrderDTO): Order => {
  return {
    id: dto.id,
    number: dto.number,
    totalPrice: Number(dto.total_price),
    createdAt: dto.created_at,
    status: dto.status,
  };
};
