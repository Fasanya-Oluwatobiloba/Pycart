import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Minus, Plus } from 'lucide-react-native';

interface ProductQuantityProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  min?: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  disabled?: boolean;
}

export const ProductQuantity: React.FC<ProductQuantityProps> = ({
  quantity,
  onIncrease,
  onDecrease,
  min = 1,
  max = 99,
  size = 'md',
  showLabel = false,
  disabled = false,
}) => {
  const sizeClasses = {
    sm: { button: 'w-7 h-7', icon: 14, text: 'text-sm', label: 'text-sm' },
    md: { button: 'w-9 h-9', icon: 16, text: 'text-base', label: 'text-base' },
    lg: { button: 'w-11 h-11', icon: 18, text: 'text-lg', label: 'text-lg' },
  };

  const sizeConfig = sizeClasses[size];

  const canDecrease = quantity > min && !disabled;
  const canIncrease = quantity < max && !disabled;

  return (
    <View className="flex-row items-center">
      {showLabel && (
        <Text className={`text-gray-400 mr-4 ${sizeConfig.label}`}>
          Quantity:
        </Text>
      )}
      
      <View className="flex-row items-center border border-dark-600 rounded-lg">
        {/* Decrease Button */}
        <TouchableOpacity
          onPress={onDecrease}
          disabled={!canDecrease}
          className={`
            ${sizeConfig.button}
            items-center justify-center
            border-r border-dark-600
            ${canDecrease ? 'active:bg-dark-700' : 'opacity-50'}
          `}
        >
          <Minus
            size={sizeConfig.icon}
            color={canDecrease ? '#ffffff' : '#64748b'}
          />
        </TouchableOpacity>

        {/* Quantity Display */}
        <View className={`px-4 ${sizeConfig.button} items-center justify-center`}>
          <Text className={`text-white font-bold ${sizeConfig.text}`}>
            {quantity}
          </Text>
        </View>

        {/* Increase Button */}
        <TouchableOpacity
          onPress={onIncrease}
          disabled={!canIncrease}
          className={`
            ${sizeConfig.button}
            items-center justify-center
            border-l border-dark-600
            ${canIncrease ? 'active:bg-dark-700' : 'opacity-50'}
          `}
        >
          <Plus
            size={sizeConfig.icon}
            color={canIncrease ? '#ffffff' : '#64748b'}
          />
        </TouchableOpacity>
      </View>

      {/* Stock Info */}
      {max < 99 && (
        <Text className="text-gray-400 text-sm ml-3">
          {max} available
        </Text>
      )}
    </View>
  );
};