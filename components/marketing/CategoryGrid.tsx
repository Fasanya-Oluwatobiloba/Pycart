import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import { Category } from '@/lib/constants/products';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CATEGORY_WIDTH = (SCREEN_WIDTH - 48) / 2; // 2 columns with padding

interface CategoryGridProps {
  categories: Category[];
  onCategoryPress?: (category: Category) => void;
  columns?: 2 | 3 | 4;
  showCount?: boolean;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({
  categories,
  onCategoryPress,
  columns = 2,
  showCount = true,
}) => {
  const gridWidth = columns === 2 
    ? CATEGORY_WIDTH 
    : columns === 3 
      ? (SCREEN_WIDTH - 64) / 3 // 3 columns with padding
      : (SCREEN_WIDTH - 80) / 4; // 4 columns with padding

  const renderCategory = (category: Category) => (
    <TouchableOpacity
      key={category.id}
      onPress={() => onCategoryPress?.(category)}
      className="mb-4"
      style={{ width: gridWidth }}
      activeOpacity={0.7}
    >
      <View
        className="rounded-xl p-4 items-center justify-center"
        style={{
          backgroundColor: `${category.color}20`, // 20% opacity
          borderLeftWidth: 4,
          borderLeftColor: category.color,
          minHeight: 120,
        }}
      >
        <Text className="text-3xl mb-2">{category.icon}</Text>
        <Text className="text-white font-bold text-center text-sm">
          {category.name}
        </Text>
        {showCount && (
          <Text className="text-gray-400 text-xs mt-1">
            {category.productCount} items
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );

  if (columns === 2) {
    return (
      <View className="flex-row flex-wrap justify-between px-6">
        {categories.map((category) => renderCategory(category))}
      </View>
    );
  }

  // For 3 or 4 columns, use horizontal scroll
  return (
    <View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="pl-6"
      >
        {categories.map((category) => (
          <View key={category.id} style={{ marginRight: 16 }}>
            {renderCategory(category)}
          </View>
        ))}
      </ScrollView>
    </View>
  );
};