import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Minus, Plus, Trash2 } from 'lucide-react-native';
import { Button } from '@/components/ui/Button';
import { CartItem as CartItemType } from '@/lib/providers/CartProvider';

interface CartItemProps {
  item: CartItemType;
  onRemove: () => void;
  onQuantityChange: (quantity: number) => void;
  editable?: boolean;
}

export const CartItem: React.FC<CartItemProps> = ({
  item,
  onRemove,
  onQuantityChange,
  editable = true,
}) => {
  const [loading, setLoading] = useState(false);

  const handleIncrease = async () => {
    if (!editable) return;
    setLoading(true);
    try {
      await onQuantityChange(item.quantity + 1);
    } finally {
      setLoading(false);
    }
  };

  const handleDecrease = async () => {
    if (!editable) return;
    setLoading(true);
    try {
      await onQuantityChange(item.quantity - 1);
    } finally {
      setLoading(false);
    }
  };

  const totalPrice = item.price * item.quantity;

  return (
    <View className="bg-dark-800 rounded-xl p-4 mb-3">
      <View className="flex-row">
        {/* Product Image */}
        <View className="relative">
          <Image
            source={{ uri: item.image }}
            className="w-20 h-20 rounded-lg"
            resizeMode="cover"
          />
          {item.variant && (
            <View className="absolute -top-1 -right-1 bg-dark-900 px-1.5 py-0.5 rounded">
              <Text className="text-gray-400 text-xs">{item.variant}</Text>
            </View>
          )}
        </View>

        {/* Product Details */}
        <View className="flex-1 ml-4">
          <View className="flex-row justify-between items-start">
            <View className="flex-1 mr-2">
              <Text className="text-white font-bold text-base mb-1" numberOfLines={2}>
                {item.title}
              </Text>
              <Text className="text-primary-500 font-bold text-lg">
                ${item.price.toFixed(2)}
              </Text>
            </View>
            
            {editable && (
              <TouchableOpacity onPress={onRemove} className="p-1 -m-1">
                <Trash2 size={18} color="#ef4444" />
              </TouchableOpacity>
            )}
          </View>

          {/* Stock Info */}
          <Text className="text-gray-400 text-xs mb-3">
            {item.stock} in stock
          </Text>

          {/* Quantity Controls */}
          <View className="flex-row justify-between items-center">
            <View className="flex-row items-center">
              {editable ? (
                <>
                  <TouchableOpacity
                    onPress={handleDecrease}
                    disabled={item.quantity <= 1 || loading}
                    className={`
                      w-8 h-8 rounded-lg items-center justify-center
                      ${item.quantity <= 1 || loading ? 'bg-dark-700 opacity-50' : 'bg-dark-700 active:bg-dark-600'}
                    `}
                  >
                    <Minus size={16} color={item.quantity <= 1 ? '#475569' : '#ffffff'} />
                  </TouchableOpacity>
                  
                  <View className="w-12 items-center">
                    <Text className="text-white font-bold text-base">
                      {item.quantity}
                    </Text>
                  </View>
                  
                  <TouchableOpacity
                    onPress={handleIncrease}
                    disabled={item.quantity >= item.stock || loading}
                    className={`
                      w-8 h-8 rounded-lg items-center justify-center
                      ${item.quantity >= item.stock || loading ? 'bg-dark-700 opacity-50' : 'bg-dark-700 active:bg-dark-600'}
                    `}
                  >
                    <Plus size={16} color={item.quantity >= item.stock ? '#475569' : '#ffffff'} />
                  </TouchableOpacity>
                </>
              ) : (
                <Text className="text-white font-bold">
                  Qty: {item.quantity}
                </Text>
              )}
            </View>

            {/* Item Total */}
            <Text className="text-white font-bold text-lg">
              ${totalPrice.toFixed(2)}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};