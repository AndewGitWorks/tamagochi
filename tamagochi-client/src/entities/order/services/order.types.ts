export type OrderStatus =
  | 'PENDING'
  | 'AWAITING_PAYMENT'
  | 'PAID'
  | 'PAYMENT_FAILED'
  | 'DELIVERING'
  | 'DELIVERED'
  | 'CANCELLED';

export type OrderDTO = {
  id: number;
  user_id: number;
  number: string;
  total_price: string;
  delivery_address: string;
  created_at: string;
  status: OrderStatus;
};

export type CheckoutOrderDTO = {
  delivery_address: string;
};

export type PaymentOrderDTO = {
  approved: boolean;
};

export type OrderItemDTO = {
  id: number;
  order_id: number;
  product_id: number;
  quantity: number;
  price: string;
};

export type OrdersQueryParams = {
  limit: number;
  offset: number;
};

export type Order = {
  id: number;
  userId: number;
  number: string;
  totalPrice: number;
  deliveryAddress: string;
  createdAt: string;
  status: OrderStatus;
};

export type CheckoutOrderPayload = {
  deliveryAddress: string;
};

export type PaymentOrderPayload = {
  orderId: number;
  approved: boolean;
};

export type OrderItem = {
  id: number;
  orderId: number;
  productId: number;
  quantity: number;
  price: number;
};
