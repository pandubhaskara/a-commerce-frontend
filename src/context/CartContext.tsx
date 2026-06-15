import { createContext, useContext, useReducer, useEffect, type ReactNode } from 'react';
import type { CartItem, Product } from '../types';

/* ── Types ──────────────────────────────────────────────── */
interface CartState {
  items: CartItem[];
  discountCode: string;
  discountPercent: number;
}

type CartAction =
  | { type: 'ADD_ITEM'; product: Product; size: string; quantity?: number }
  | { type: 'REMOVE_ITEM'; productId: string; size: string }
  | { type: 'UPDATE_QTY'; productId: string; size: string; quantity: number }
  | { type: 'APPLY_DISCOUNT'; code: string }
  | { type: 'CLEAR_CART' }
  | { type: 'LOAD_CART'; state: CartState };

interface CartContextValue extends CartState {
  addItem: (product: Product, size: string, quantity?: number) => void;
  removeItem: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  applyDiscount: (code: string) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
  discountAmount: number;
  shipping: number;
  tax: number;
  total: number;
}

/* ── Discount codes (mock) ──────────────────────────────── */
const DISCOUNT_CODES: Record<string, number> = {
  'SAVE10': 10,
  'SAVE20': 20,
  'WELCOME': 15,
};

/* ── Reducer ────────────────────────────────────────────── */
const initialState: CartState = {
  items: [],
  discountCode: '',
  discountPercent: 0,
};

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find(
        (i) => i.product.id === action.product.id && i.size === action.size
      );
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.product.id === action.product.id && i.size === action.size
              ? { ...i, quantity: Math.min(i.quantity + (action.quantity ?? 1), i.product.stock) }
              : i
          ),
        };
      }
      return {
        ...state,
        items: [...state.items, { product: action.product, size: action.size, quantity: action.quantity ?? 1 }],
      };
    }
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(
          (i) => !(i.product.id === action.productId && i.size === action.size)
        ),
      };
    case 'UPDATE_QTY':
      if (action.quantity <= 0) {
        return {
          ...state,
          items: state.items.filter(
            (i) => !(i.product.id === action.productId && i.size === action.size)
          ),
        };
      }
      return {
        ...state,
        items: state.items.map((i) =>
          i.product.id === action.productId && i.size === action.size
            ? { ...i, quantity: Math.min(action.quantity, i.product.stock) }
            : i
        ),
      };
    case 'APPLY_DISCOUNT': {
      const percent = DISCOUNT_CODES[action.code.toUpperCase()];
      if (percent) {
        return { ...state, discountCode: action.code.toUpperCase(), discountPercent: percent };
      }
      return state;
    }
    case 'CLEAR_CART':
      return initialState;
    case 'LOAD_CART':
      return action.state;
    default:
      return state;
  }
}

/* ── Context ────────────────────────────────────────────── */
const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState, (initial) => {
    try {
      const saved = localStorage.getItem('a-commerce-cart');
      return saved ? JSON.parse(saved) : initial;
    } catch {
      return initial;
    }
  });

  // Persist to localStorage on change
  useEffect(() => {
    localStorage.setItem('a-commerce-cart', JSON.stringify(state));
  }, [state]);

  const itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = state.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const discountAmount = subtotal * (state.discountPercent / 100);
  const shipping = subtotal > 100 ? 0 : 9.99;
  const tax = (subtotal - discountAmount) * 0.08;
  const total = subtotal - discountAmount + shipping + tax;

  const value: CartContextValue = {
    ...state,
    addItem: (product, size, quantity) => dispatch({ type: 'ADD_ITEM', product, size, quantity }),
    removeItem: (productId, size) => dispatch({ type: 'REMOVE_ITEM', productId, size }),
    updateQuantity: (productId, size, quantity) => dispatch({ type: 'UPDATE_QTY', productId, size, quantity }),
    applyDiscount: (code) => dispatch({ type: 'APPLY_DISCOUNT', code }),
    clearCart: () => dispatch({ type: 'CLEAR_CART' }),
    itemCount,
    subtotal,
    discountAmount,
    shipping,
    tax,
    total,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

/* eslint-disable react-refresh/only-export-components */
export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
