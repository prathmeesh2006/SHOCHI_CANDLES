'use client';

import { ReactNode, createContext, useContext } from 'react';
import { useCartStore } from '@/lib/hooks/useCartStore';

interface CartContextType {
  open: boolean;
  toggleCart: () => void;
  closeCart: () => void;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const { isOpen, toggleCart, closeCart } = useCartStore();

  return (
    <CartContext.Provider value={{ open: isOpen, toggleCart, closeCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCartContext() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCartContext must be used within CartProvider');
  return ctx;
}