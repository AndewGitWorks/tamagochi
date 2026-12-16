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
