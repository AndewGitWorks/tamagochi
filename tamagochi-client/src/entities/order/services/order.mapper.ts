import type { Order, OrderDTO, OrderItem, OrderItemDTO } from './order.types';

export const mapOrderDto = (dto: OrderDTO): Order => {
  return {
    id: dto.id,
    number: dto.number,
    totalPrice: Number(dto.total_price),
    createdAt: dto.created_at,
    status: dto.status,
  };
};

export const mapOrderItemDto = (dto: OrderItemDTO): OrderItem => {
  return {
    id: dto.id,
    orderId: dto.order_id,
    productId: dto.product_id,
    quantity: dto.quantity,
    price: Number(dto.price),
  };
};
