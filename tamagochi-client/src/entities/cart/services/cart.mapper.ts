import type {
  AddCartItemDTO,
  AddCartItemPayload,
  Cart,
  CartDTO,
  CartItem,
  CartItemDTO,
  CartOrder,
  CartOrderDTO,
  UpdateCartItemDTO,
  UpdateCartItemPayload,
} from './cart.types';

const mapCartOrderDto = (dto: CartOrderDTO): CartOrder => {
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

const mapCartItemDto = (dto: CartItemDTO): CartItem => {
  return {
    id: dto.id,
    orderId: dto.order_id,
    productId: dto.product_id,
    quantity: dto.quantity,
    price: Number(dto.price),
  };
};

export const mapCartDto = (dto: CartDTO): Cart => {
  return {
    order: mapCartOrderDto(dto.order),
    items: dto.items.map(mapCartItemDto),
  };
};

export const mapAddCartItemPayload = (payload: AddCartItemPayload): AddCartItemDTO => {
  return {
    product_id: payload.productId,
    quantity: payload.quantity,
  };
};

export const mapUpdateCartItemPayload = (
  payload: UpdateCartItemPayload,
): UpdateCartItemDTO => {
  return {
    quantity: payload.quantity,
  };
};
