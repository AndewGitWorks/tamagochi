export { CartButton } from './ui/cart-button/CartButton';
export { QuantityControl } from './ui/quantity-control/QuantityControl';

export { useCart } from './hooks/useCart';

export { clearCart, clearCurrentCart, default as cartReducer } from './store/cartSlice';
export { addCartItem, fetchCart, removeCartItem, updateCartItem } from './store/cartThunk';

export type {
  AddCartItemPayload,
  Cart,
  CartItem,
  UpdateCartItemPayload,
} from './services/cart.types';
