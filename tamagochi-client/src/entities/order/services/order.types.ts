export type OrderStatus =
  | 'PENDING'
  | 'PAID'
  | 'PAYMENT_FAILED'
  | 'DELIVERING'
  | 'DELIVERED'
  | 'CANCELLED';

export type OrderDTO = {
  id: number;
  number: string;
  total_price: string;
  created_at: string;
  status: OrderStatus;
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
  number: string;
  totalPrice: number;
  createdAt: string;
  status: OrderStatus;
};

export type OrderItem = {
  id: number;
  orderId: number;
  productId: number;
  quantity: number;
  price: number;
};
