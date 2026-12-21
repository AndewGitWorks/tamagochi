export { CartButton } from './ui/cart-button/CartButton';

export { useCart } from './hooks/useCart';

export { clearCart, default as cartReducer } from './store/cartSlice';
export { addCartItem, fetchCart, removeCartItem, updateCartItem } from './store/cartThunk';

export type {
  AddCartItemPayload,
  Cart,
  CartItem,
  UpdateCartItemPayload,
} from './services/cart.types';
