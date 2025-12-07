import React from 'react';
import { View, Text } from 'react-native';
import { ShoppingCart } from 'lucide-react-native';
import { useCart } from '@/lib/providers/CartProvider';

interface CartIconProps {
  color: string;
  size: number;
  showBadge?: boolean;
  badgeColor?: string;
  badgeTextColor?: string;
}

export const CartIcon: React.FC<CartIconProps> = ({
  color,
  size,
  showBadge = true,
  badgeColor = '#ef4444',
  badgeTextColor = '#ffffff',
}) => {
  const { totalItems } = useCart();

  return (
    <View className="relative">
      <ShoppingCart size={size} color={color} />
      
      {showBadge && totalItems > 0 && (
        <View 
          className="absolute -top-2 -right-2 rounded-full min-w-5 h-5 items-center justify-center px-1"
          style={{ backgroundColor: badgeColor }}
        >
          <Text 
            className="text-xs font-bold"
            style={{ color: badgeTextColor }}
          >
            {totalItems > 99 ? '99+' : totalItems}
          </Text>
        </View>
      )}
    </View>
  );
};