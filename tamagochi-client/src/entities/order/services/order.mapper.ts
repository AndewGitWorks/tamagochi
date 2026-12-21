import type {
  CheckoutOrderDTO,
  CheckoutOrderPayload,
  Order,
  OrderDTO,
  OrderItem,
  OrderItemDTO,
  PaymentOrderDTO,
  PaymentOrderPayload,
} from './order.types';

export const mapOrderDto = (dto: OrderDTO): Order => {
  return {
    id: dto.id,
    userId: dto.user_id,
    number: dto.number,
    totalPrice: Number(dto.total_price),
    deliveryAddress: dto.delivery_address,
    createdAt: dto.created_at,
    status: dto.status,
  };
};

export const mapCheckoutOrderPayload = (
  payload: CheckoutOrderPayload,
): CheckoutOrderDTO => {
  return {
    delivery_address: payload.deliveryAddress,
  };
};

export const mapPaymentOrderPayload = (
  payload: PaymentOrderPayload,
): PaymentOrderDTO => {
  return {
    approved: payload.approved,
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
