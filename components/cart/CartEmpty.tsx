import React from 'react';
import { View, Text } from 'react-native';
import { ShoppingBag } from 'lucide-react-native';
import { Button } from '@/components/ui/Button';

interface CartEmptyProps {
  title?: string;
  description?: string;
  buttonText?: string;
  onButtonPress?: () => void;
  showIcon?: boolean;
}

export const CartEmpty: React.FC<CartEmptyProps> = ({
  title = 'Your cart is empty',
  description = 'Looks like you haven\'t added any items to your cart yet',
  buttonText = 'Start Shopping',
  onButtonPress,
  showIcon = true,
}) => {
  return (
    <View className="flex-1 items-center justify-center p-6">
      <View className="items-center max-w-xs">
        {showIcon && (
          <View className="bg-dark-800 p-8 rounded-full mb-6">
            <ShoppingBag size={64} color="#475569" />
          </View>
        )}
        
        <Text className="text-2xl font-bold text-white mb-2 text-center">
          {title}
        </Text>
        
        <Text className="text-gray-400 text-center mb-8">
          {description}
        </Text>
        
        {onButtonPress && (
          <Button
            title={buttonText}
            onPress={onButtonPress}
            size="lg"
          />
        )}
      </View>
    </View>
  );
};