import { useState } from 'react';
import { View, Text, ScrollView, Alert } from 'react-native';
import { router } from 'expo-router';
import { ShoppingCart, Trash2 } from 'lucide-react-native';
import { useCart } from '@/lib/providers/CartProvider';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { CartItem } from '@/components/cart/CartItem';
import { CartSummary } from '@/components/cart/CartSummary';

export default function CartScreen() {
  const { items, totalItems, subtotal, shipping, tax, total, clearCart, removeFromCart, updateQuantity } = useCart();
  const [loading, setLoading] = useState(false);

  const handleCheckout = () => {
    if (items.length === 0) {
      Alert.alert('Empty Cart', 'Add items to your cart before checkout');
      return;
    }
    router.push('/checkout');
  };

  const handleClearCart = () => {
    Alert.alert(
      'Clear Cart',
      'Are you sure you want to remove all items from your cart?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear', style: 'destructive', onPress: clearCart }
      ]
    );
  };

  if (items.length === 0) {
    return (
      <View className="flex-1 bg-dark-900 items-center justify-center p-6">
        <View className="items-center">
          <View className="bg-dark-800 p-8 rounded-full mb-6">
            <ShoppingCart size={64} color="#475569" />
          </View>
          <Text className="text-2xl font-bold text-white mb-2">Your cart is empty</Text>
          <Text className="text-gray-400 text-center mb-8">
            Looks like you haven't added any items to your cart yet
          </Text>
          <Button
            title="Start Shopping"
            onPress={() => router.push('/(tabs)')}
            size="lg"
          />
        </View>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-dark-900">
      <View className="px-6 pt-24 pb-8">
        {/* Header */}
        <View className="flex-row justify-between items-center mb-6">
          <View>
            <Text className="text-2xl font-bold text-white">Shopping Cart</Text>
            <Text className="text-gray-400">{totalItems} items</Text>
          </View>
          <Button
            variant="ghost"
            title="Clear All"
            leftIcon={<Trash2 size={18} color="#ef4444" />}
            onPress={handleClearCart}
          />
        </View>

        {/* Cart Items */}
        <View className="mb-6">
          {items.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onRemove={() => removeFromCart(item.id)}
              onQuantityChange={(quantity) => updateQuantity(item.id, quantity)}
            />
          ))}
        </View>

        {/* Cart Summary */}
        <Card className="mb-6">
          <CartSummary
            subtotal={subtotal}
            shipping={shipping}
            tax={tax}
            total={total}
          />
        </Card>

        {/* Actions */}
        <View className="gap-6">
          <Button
            title="Proceed to Checkout"
            onPress={handleCheckout}
            loading={loading}
            size="lg"
          />
          <Button
            title="Continue Shopping"
            variant="outline"
            onPress={() => router.push('/(tabs)')}
          />
        </View>

        {/* Promo Section */}
        <View className="mt-8 bg-gradient-to-r from-primary-600/20 to-primary-800/20 rounded-xl p-6">
          <Text className="text-white font-bold mb-2">Free Shipping!</Text>
          <Text className="text-primary-200 text-sm">
            Add ${(100 - subtotal).toFixed(2)} more to qualify for free shipping
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}