import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Animated,
  Dimensions,
  BackHandler,
} from 'react-native';
import { X, ShoppingCart, ArrowRight } from 'lucide-react-native';
import { useCart } from '@/lib/providers/CartProvider';
import { Button } from '@/components/ui/Button';
import { CartItem } from '@/components/cart/CartItem';
import { CartSummary } from '@/components/cart/CartSummary';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

interface CartDrawerProps {
  visible: boolean;
  onClose: () => void;
  onCheckout?: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  visible,
  onClose,
  onCheckout,
}) => {
  const slideAnim = useRef(new Animated.Value(SCREEN_HEIGHT)).current;
  const { items, totalItems, subtotal, shipping, tax, total, removeFromCart, updateQuantity } = useCart();

  useEffect(() => {
    if (visible) {
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
        tension: 50,
        friction: 7,
      }).start();
    } else {
      Animated.spring(slideAnim, {
        toValue: SCREEN_HEIGHT,
        useNativeDriver: true,
        tension: 50,
        friction: 7,
      }).start();
    }
  }, [visible, slideAnim]);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        if (visible) {
          onClose();
          return true;
        }
        return false;
      }
    );

    return () => backHandler.remove();
  }, [visible, onClose]);

  const handleCheckout = () => {
    onClose();
    if (onCheckout) {
      onCheckout();
    }
  };

  return (
    <Animated.View
      className="absolute inset-0 z-50"
      style={{
        transform: [{ translateY: slideAnim }],
        display: visible ? 'flex' : 'none',
      }}
    >
      {/* Backdrop */}
      <TouchableOpacity
        className="absolute inset-0 bg-black/50"
        activeOpacity={1}
        onPress={onClose}
      />
      
      {/* Drawer Content */}
      <View className="absolute bottom-0 left-0 right-0 bg-dark-900 rounded-t-3xl max-h-[90%]">
        {/* Header */}
        <View className="p-6 border-b border-dark-700">
          <View className="flex-row justify-between items-center mb-4">
            <View className="flex-row items-center">
              <ShoppingCart size={24} color="#8b5cf6" className="mr-3" />
              <Text className="text-2xl font-bold text-white">
                Your Cart ({totalItems})
              </Text>
            </View>
            <TouchableOpacity onPress={onClose} className="p-2 -m-2">
              <X size={24} color="#94a3b8" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Cart Items */}
        <ScrollView className="flex-1 px-6 py-4">
          {items.length === 0 ? (
            <View className="py-12 items-center">
              <ShoppingCart size={48} color="#475569" />
              <Text className="text-xl font-bold text-white mt-4 mb-2">
                Cart is empty
              </Text>
              <Text className="text-gray-400 text-center">
                Add items to get started
              </Text>
            </View>
          ) : (
            <>
              {items.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onRemove={() => removeFromCart(item.id)}
                  onQuantityChange={(quantity) => updateQuantity(item.id, quantity)}
                />
              ))}
            </>
          )}
        </ScrollView>

        {/* Footer */}
        {items.length > 0 && (
          <View className="p-6 border-t border-dark-700 bg-dark-900">
            <CartSummary
              subtotal={subtotal}
              shipping={shipping}
              tax={tax}
              total={total}
              compact
              className="mb-4"
            />
            
            <View className="gap-6">
              <Button
                title={`Checkout • $${total.toFixed(2)}`}
                onPress={handleCheckout}
                size="lg"
                rightIcon={<ArrowRight size={20} color="#ffffff" />}
              />
              
              <Button
                title="Continue Shopping"
                variant="outline"
                onPress={onClose}
              />
            </View>
          </View>
        )}
      </View>
    </Animated.View>
  );
};