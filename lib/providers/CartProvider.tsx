import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { storage } from '@/lib/utils/storage';
import { Product } from '@/lib/constants/products';

export interface CartItem {
  id: string;
  productId: string;
  title: string;
  price: number;
  image: string;
  quantity: number;
  variant?: string;
  stock: number;
}

interface CartContextType {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  addToCart: (product: Product, quantity?: number, variant?: string) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  getItemQuantity: (productId: string) => number;
  isInCart: (productId: string) => boolean;
  calculateTotals: () => {
    subtotal: number;
    shipping: number;
    tax: number;
    total: number;
  };
}

export const CartContext = createContext<CartContextType | undefined>(undefined);

const SHIPPING_THRESHOLD = 100;
const SHIPPING_COST = 9.99;
const TAX_RATE = 0.08; // 8%

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCart();
  }, []);

  useEffect(() => {
    if (!loading) {
      saveCart();
    }
  }, [items, loading]);

  const loadCart = async () => {
    try {
      const savedCart = await storage.getCart();
      setItems(savedCart);
    } catch (error) {
      console.error('Failed to load cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveCart = async () => {
    try {
      await storage.saveCart(items);
    } catch (error) {
      console.error('Failed to save cart:', error);
    }
  };

  const addToCart = async (product: Product, quantity: number = 1, variant?: string) => {
    const existingItem = items.find(item => item.productId === product.id && item.variant === variant);
    
    if (existingItem) {
      // Update quantity if item exists
      const newQuantity = existingItem.quantity + quantity;
      if (newQuantity > product.stock) {
        throw new Error(`Only ${product.stock} items available`);
      }
      
      setItems(prev => prev.map(item => 
        item.productId === product.id && item.variant === variant
          ? { ...item, quantity: newQuantity }
          : item
      ));
    } else {
      // Add new item
      if (quantity > product.stock) {
        throw new Error(`Only ${product.stock} items available`);
      }
      
      const newItem: CartItem = {
        id: `${product.id}-${variant || 'default'}-${Date.now()}`,
        productId: product.id,
        title: product.title,
        price: product.price,
        image: product.images[0],
        quantity,
        variant,
        stock: product.stock,
      };
      
      setItems(prev => [...prev, newItem]);
    }
  };

  const removeFromCart = async (productId: string) => {
    setItems(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = async (productId: string, quantity: number) => {
    if (quantity < 1) {
      await removeFromCart(productId);
      return;
    }
    
    const item = items.find(item => item.id === productId);
    if (item && quantity > item.stock) {
      throw new Error(`Only ${item.stock} items available`);
    }
    
    setItems(prev => prev.map(item => 
      item.id === productId ? { ...item, quantity } : item
    ));
  };

  const clearCart = async () => {
    setItems([]);
  };

  const getItemQuantity = useCallback((productId: string) => {
    const item = items.find(item => item.productId === productId);
    return item ? item.quantity : 0;
  }, [items]);

  const isInCart = useCallback((productId: string) => {
    return items.some(item => item.productId === productId);
  }, [items]);

  const calculateTotals = useCallback(() => {
    const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
    const tax = subtotal * TAX_RATE;
    const total = subtotal + shipping + tax;
    
    return { subtotal, shipping, tax, total };
  }, [items]);

  const totals = calculateTotals();
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems,
        subtotal: totals.subtotal,
        shipping: totals.shipping,
        tax: totals.tax,
        total: totals.total,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getItemQuantity,
        isInCart,
        calculateTotals,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};