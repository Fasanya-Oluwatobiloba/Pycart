import React from 'react';
import { View, Text } from 'react-native';

interface CartSummaryProps {
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  showLabels?: boolean;
  compact?: boolean;
  className?: string;
}

export const CartSummary: React.FC<CartSummaryProps> = ({
  subtotal,
  shipping,
  tax,
  total,
  showLabels = true,
  compact = false,
  className = '',
}) => {
  const isFreeShipping = shipping === 0;
  const shippingThreshold = 100;
  const amountNeeded = shippingThreshold - subtotal;

  return (
    <View className={`space-y-3 ${className}`}>
      {showLabels && (
        <Text className="text-lg font-bold text-white mb-4">
          Order Summary
        </Text>
      )}
      
      {/* Subtotal */}
      <View className="flex-row justify-between mb-3">
        <Text className={`${compact ? 'text-sm' : 'text-base'} text-gray-400`}>
          Subtotal
        </Text>
        <Text className={`${compact ? 'text-sm' : 'text-base'} text-white`}>
          ${subtotal.toFixed(2)}
        </Text>
      </View>

      {/* Shipping */}
      <View className="flex-row justify-between mb-3">
        <Text className={`${compact ? 'text-sm' : 'text-base'} text-gray-400`}>
          Shipping
        </Text>
        <View className="items-end">
          <Text className={`${compact ? 'text-sm' : 'text-base'} ${
            isFreeShipping ? 'text-green-600' : 'text-white'
          }`}>
            {isFreeShipping ? 'FREE' : `$${shipping.toFixed(2)}`}
          </Text>
          {!isFreeShipping && subtotal > 0 && amountNeeded > 0 && (
            <Text className="text-primary-400 text-xs mt-1">
              Add ${amountNeeded.toFixed(2)} for free shipping
            </Text>
          )}
        </View>
      </View>

      {/* Tax */}
      <View className="flex-row justify-between">
        <Text className={`${compact ? 'text-sm' : 'text-base'} text-gray-400`}>
          Tax
        </Text>
        <Text className={`${compact ? 'text-sm' : 'text-base'} text-white`}>
          ${tax.toFixed(2)}
        </Text>
      </View>

      {/* Divider */}
      <View className="h-px bg-dark-600 my-1" />

      {/* Total */}
      <View className="flex-row justify-between items-center">
        <Text className={`${compact ? 'text-lg' : 'text-xl'} font-bold text-white`}>
          Total
        </Text>
        <View className="items-end">
          <Text className={`${compact ? 'text-lg' : 'text-xl'} font-bold text-white`}>
            ${total.toFixed(2)}
          </Text>
          <Text className="text-gray-400 text-xs mt-1">
            {isFreeShipping ? 'Free shipping applied' : 'Shipping calculated'}
          </Text>
        </View>
      </View>

      {/* Estimated Delivery */}
      <View className="bg-dark-700 rounded-lg p-3 mt-4">
        <Text className="text-white font-medium text-sm">
          🚚 Estimated Delivery
        </Text>
        <Text className="text-gray-400 text-xs mt-1">
          {isFreeShipping ? '3-5 business days' : '2-3 business days'}
        </Text>
      </View>
    </View>
  );
};