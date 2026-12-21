export type CartOrderDTO = {
  id: number;
  user_id: number;
  number: string;
  total_price: string;
  delivery_address: string;
  created_at: string;
  status: 'PENDING';
};

export type CartItemDTO = {
  id: number;
  order_id: number;
  product_id: number;
  quantity: number;
  price: string;
};

export type CartDTO = {
  order: CartOrderDTO;
  items: CartItemDTO[];
};

export type AddCartItemDTO = {
  product_id: number;
  quantity: number;
};

export type UpdateCartItemDTO = {
  quantity: number;
};

export type CartOrder = {
  id: number;
  userId: number;
  number: string;
  totalPrice: number;
  deliveryAddress: string;
  createdAt: string;
  status: 'PENDING';
};

export type CartItem = {
  id: number;
  orderId: number;
  productId: number;
  quantity: number;
  price: number;
};

export type Cart = {
  order: CartOrder;
  items: CartItem[];
};

export type AddCartItemPayload = {
  productId: number;
  quantity: number;
};

export type UpdateCartItemPayload = {
  itemId: number;
  quantity: number;
};
