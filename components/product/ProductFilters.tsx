import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { Slider } from '@miblanchard/react-native-slider';
import { X, Check } from 'lucide-react-native';
import { Button } from '@/components/ui/Button';

interface ProductFiltersProps {
  priceRange: [number, number];
  onPriceChange: (range: [number, number]) => void;
  brands: string[];
  selectedBrands: string[];
  onBrandToggle: (brand: string) => void;
  categories?: string[];
  selectedCategory?: string;
  onCategorySelect?: (category: string) => void;
  showInStock?: boolean;
  onStockToggle?: (show: boolean) => void;
  rating?: number;
  onRatingChange?: (rating: number) => void;
  onClear: () => void;
  onApply?: () => void;
  minPrice?: number;
  maxPrice?: number;
}

export const ProductFilters: React.FC<ProductFiltersProps> = ({
  priceRange,
  onPriceChange,
  brands,
  selectedBrands,
  onBrandToggle,
  categories,
  selectedCategory,
  onCategorySelect,
  showInStock,
  onStockToggle,
  rating,
  onRatingChange,
  onClear,
  onApply,
  minPrice = 0,
  maxPrice = 2000,
}) => {
  const [localPriceRange, setLocalPriceRange] = useState(priceRange);

  const handlePriceChange = (values: number[]) => {
    setLocalPriceRange([values[0], values[1]]);
  };

  const handlePriceChangeComplete = () => {
    onPriceChange(localPriceRange);
  };

  const handleApply = () => {
    onPriceChange(localPriceRange);
    onApply?.();
  };

  const ratings = [4, 3, 2, 1];

  return (
    <View className="bg-dark-800 rounded-xl p-4">
      {/* Header */}
      <View className="flex-row justify-between items-center mb-6">
        <Text className="text-xl font-bold text-white">Filters</Text>
        <TouchableOpacity onPress={onClear} className="p-1">
          <Text className="text-primary-400 text-sm font-medium">Clear All</Text>
        </TouchableOpacity>
      </View>

      {/* Price Range */}
      <View className="mb-6">
        <Text className="text-white font-bold mb-4">Price Range</Text>
        <View className="px-2">
          <Slider
            value={localPriceRange}
            onValueChange={handlePriceChange}
            onSlidingComplete={handlePriceChangeComplete}
            minimumValue={minPrice}
            maximumValue={maxPrice}
            step={10}
            thumbTintColor="#8b5cf6"
            minimumTrackTintColor="#8b5cf6"
            maximumTrackTintColor="#334155"
          />
        </View>
        <View className="flex-row justify-between mt-3">
          <Text className="text-gray-400">${localPriceRange[0]}</Text>
          <Text className="text-gray-400">${localPriceRange[1]}</Text>
        </View>
      </View>

      {/* Brands */}
      {brands.length > 0 && (
        <View className="mb-6">
          <Text className="text-white font-bold mb-3">Brands</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {brands.map((brand) => {
              const isSelected = selectedBrands.includes(brand);
              return (
                <TouchableOpacity
                  key={brand}
                  onPress={() => onBrandToggle(brand)}
                  className={`
                    px-4 py-2 rounded-full mr-3 flex-row items-center
                    ${isSelected ? 'bg-primary-500' : 'bg-dark-700'}
                  `}
                >
                  {isSelected && (
                    <Check size={14} color="#ffffff" className="mr-1" />
                  )}
                  <Text className={isSelected ? 'text-white' : 'text-gray-300'}>
                    {brand}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      )}

      {/* Categories */}
      {categories && categories.length > 0 && (
        <View className="mb-6">
          <Text className="text-white font-bold mb-3">Categories</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <TouchableOpacity
                  key={category}
                  onPress={() => onCategorySelect?.(category)}
                  className={`
                    px-4 py-2 rounded-full mr-3
                    ${isSelected ? 'bg-primary-500' : 'bg-dark-700'}
                  `}
                >
                  <Text className={isSelected ? 'text-white' : 'text-gray-300'}>
                    {category}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      )}

      {/* Rating */}
      {onRatingChange && (
        <View className="mb-6">
          <Text className="text-white font-bold mb-3">Minimum Rating</Text>
          <View className="flex-row space-x-3">
            {ratings.map((star) => (
              <TouchableOpacity
                key={star}
                onPress={() => onRatingChange(star)}
                className={`
                  flex-row items-center px-3 py-2 rounded-lg
                  ${rating === star ? 'bg-primary-500/20 border border-primary-500' : 'bg-dark-700'}
                `}
              >
                <Text className="text-yellow-500 mr-1">★</Text>
                <Text className={rating === star ? 'text-primary-400' : 'text-gray-300'}>
                  {star}+
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      {/* In Stock Toggle */}
      {onStockToggle && (
        <View className="flex-row justify-between items-center mb-6">
          <Text className="text-white font-bold">In Stock Only</Text>
          <Switch
            value={showInStock}
            onValueChange={onStockToggle}
            trackColor={{ false: '#334155', true: '#8b5cf6' }}
            thumbColor="#ffffff"
          />
        </View>
      )}

      {/* Apply Button */}
      <Button
        title="Apply Filters"
        onPress={handleApply}
        size="lg"
      />
    </View>
  );
};