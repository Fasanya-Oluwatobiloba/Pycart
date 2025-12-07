import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { CartProvider } from '@/lib/providers/CartProvider';
import { FavoritesProvider } from '@/lib/providers/FavoritesProvider';
import { AuthProvider } from '@/lib/providers/AuthProvider';
import { ThemeProvider } from '@/lib/providers/ThemeProvider';
import '../global.css';

export default function RootLayout() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <FavoritesProvider>
            <StatusBar style="light" />
            <Stack screenOptions={{ headerShown: false }}>
              <Stack.Screen name="index" />
              <Stack.Screen name="(auth)" />
              <Stack.Screen name="(tabs)" />
              <Stack.Screen name="product/[id]" />
              <Stack.Screen name="product/category" />
              <Stack.Screen name="checkout/index" />
              <Stack.Screen name="orders/[id]" />
            </Stack>
          </FavoritesProvider>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}