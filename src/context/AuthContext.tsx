import { createContext, useContext, useState, type ReactNode } from 'react';
import type { User, Order, OrderStatus, ShippingAddress } from '../types';
import { products } from '../data/products';

/* ── Types ──────────────────────────────────────────────── */
interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  orders: Order[];
  addOrder: (order: Omit<Order, 'id' | 'userId' | 'createdAt' | 'status'>) => Order;
}

/* ── Mock user ──────────────────────────────────────────── */
const MOCK_USER: User = {
  id: 'user-1',
  name: 'Alex Johnson',
  email: 'alex@example.com',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face',
  joinedDate: '2025-09-15',
};

const MOCK_ADDRESS: ShippingAddress = {
  fullName: 'Alex Johnson',
  addressLine1: '123 Commerce Street',
  addressLine2: 'Apt 4B',
  city: 'San Francisco',
  state: 'CA',
  postalCode: '94102',
  country: 'United States',
  phone: '+1 (555) 123-4567',
};

/* ── Mock orders ────────────────────────────────────────── */
const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-2026-0042',
    userId: 'user-1',
    items: [
      { product: products[0], quantity: 1, size: 'US 10', priceAtPurchase: 189.99 },
      { product: products[7], quantity: 2, size: 'L', priceAtPurchase: 49.99 },
    ],
    status: 'delivered' as OrderStatus,
    subtotal: 289.97,
    shipping: 0,
    tax: 23.20,
    discount: 0,
    total: 313.17,
    shippingAddress: MOCK_ADDRESS,
    paymentMethod: 'Visa •••• 4242',
    createdAt: '2026-05-28T14:30:00Z',
    estimatedDelivery: '2026-06-03',
    trackingNumber: 'TRK-9876543210',
  },
  {
    id: 'ORD-2026-0038',
    userId: 'user-1',
    items: [
      { product: products[2], quantity: 1, size: 'One Size', priceAtPurchase: 449.99 },
    ],
    status: 'shipped' as OrderStatus,
    subtotal: 449.99,
    shipping: 0,
    tax: 36.00,
    discount: 45.00,
    total: 440.99,
    shippingAddress: MOCK_ADDRESS,
    paymentMethod: 'Visa •••• 4242',
    createdAt: '2026-06-10T09:15:00Z',
    estimatedDelivery: '2026-06-18',
    trackingNumber: 'TRK-1234567890',
  },
  {
    id: 'ORD-2026-0029',
    userId: 'user-1',
    items: [
      { product: products[3], quantity: 1, size: 'One Size', priceAtPurchase: 299.99 },
      { product: products[6], quantity: 1, size: 'One Size', priceAtPurchase: 159.99 },
    ],
    status: 'pending' as OrderStatus,
    subtotal: 459.98,
    shipping: 0,
    tax: 36.80,
    discount: 0,
    total: 496.78,
    shippingAddress: MOCK_ADDRESS,
    paymentMethod: 'PayPal',
    createdAt: '2026-06-14T08:00:00Z',
    estimatedDelivery: '2026-06-22',
  },
];

/* ── Context ────────────────────────────────────────────── */
const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem('a-commerce-user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);

  const login = async (email: string, _password: string): Promise<boolean> => {
    // Simulated login — accepts any email with 6+ char password
    if (email && _password.length >= 6) {
      const u = { ...MOCK_USER, email };
      setUser(u);
      localStorage.setItem('a-commerce-user', JSON.stringify(u));
      return true;
    }
    return false;
  };

  const register = async (name: string, email: string, _password: string): Promise<boolean> => {
    if (name && email && _password.length >= 6) {
      const u = { ...MOCK_USER, name, email, id: `user-${Date.now()}` };
      setUser(u);
      localStorage.setItem('a-commerce-user', JSON.stringify(u));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('a-commerce-user');
  };

  const addOrder = (orderData: Omit<Order, 'id' | 'userId' | 'createdAt' | 'status'>): Order => {
    const newOrder: Order = {
      ...orderData,
      id: `ORD-2026-${String(orders.length + 43).padStart(4, '0')}`,
      userId: user?.id ?? 'guest',
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout, orders, addOrder }}>
      {children}
    </AuthContext.Provider>
  );
}

/* eslint-disable react-refresh/only-export-components */
export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
