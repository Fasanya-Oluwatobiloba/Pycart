// Remove React Navigation imports and use expo-router types instead
import { Href } from 'expo-router';

// Root Stack Param List
export type RootStackParamList = {
  index: undefined;
  '(auth)': undefined;
  '(tabs)': undefined;
  'product/[id]': { id: string };
  'product/category': undefined;
  checkout: undefined;
  'orders/[id]': { id: string };
};

// Route names for type safety
export const ROUTES = {
  ONBOARDING: 'index',
  LOGIN: '/(auth)/login',
  REGISTER: '/(auth)/register',
  FORGOT_PASSWORD: '/(auth)/forgot-password',
  HOME: '/(tabs)',
  SEARCH: '/(tabs)/search',
  CART: '/(tabs)/cart',
  FAVORITES: '/(tabs)/favorites',
  PROFILE: '/(tabs)/profile',
  PRODUCT_DETAIL: (id: string) => `/product/${id}` as Href,
  PRODUCT_CATEGORY: '/product/category',
  CHECKOUT: '/checkout',
  ORDER_DETAILS: (id: string) => `/orders/${id}` as Href,
} as const;

// Screen components props
export interface ScreenProps {
  params?: Record<string, any>;
}

// Remove React Navigation specific types