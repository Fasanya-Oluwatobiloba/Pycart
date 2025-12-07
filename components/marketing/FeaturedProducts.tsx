import React from 'react';
import { View, Text, ScrollView, Dimensions } from 'react-native';
import { router } from 'expo-router';
import { Product } from '@/lib/constants/products';
import { ProductCard } from '@/components/product/ProductCard';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const PRODUCT_WIDTH = (SCREEN_WIDTH - 48) / 2.5; // For horizontal scroll

interface FeaturedProductsProps {
  products: Product[];
  title?: string;
  subtitle?: string;
  layout?: 'grid' | 'horizontal';
  columns?: 2 | 3;
  showViewAll?: boolean;
  onViewAllPress?: () => void;
}

export const FeaturedProducts: React.FC<FeaturedProductsProps> = ({
  products,
  title = 'Featured Products',
  subtitle,
  layout = 'grid',
  columns = 2,
  showViewAll = true,
  onViewAllPress,
}) => {
  const handleProductPress = (productId: string) => {
    router.push(`/product/${productId}`);
  };

  const handleViewAll = () => {
    if (onViewAllPress) {
      onViewAllPress();
    } else {
      router.push('/product/category');
    }
  };

  if (layout === 'horizontal') {
    return (
      <View className="mb-8">
        {/* Header */}
        <View className="flex-row justify-between items-center px-6 mb-4">
          <View>
            <Text className="text-xl font-bold text-white">{title}</Text>
            {subtitle && (
              <Text className="text-gray-400 text-sm">{subtitle}</Text>
            )}
          </View>
          {showViewAll && (
            <Text
              className="text-primary-400 font-medium text-sm"
              onPress={handleViewAll}
            >
              View All
            </Text>
          )}
        </View>

        {/* Horizontal Scroll */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="pl-6"
        >
          {products.map((product) => (
            <View
              key={product.id}
              style={{ 
                width: PRODUCT_WIDTH,
                marginRight: 12,
              }}
            >
              <ProductCard
                product={product}
                onPress={() => handleProductPress(product.id)}
                showActions={false}
              />
            </View>
          ))}
        </ScrollView>
      </View>
    );
  }

  // Grid layout (default)
  return (
    <View className="mb-8 px-6">
      {/* Header */}
      <View className="flex-row justify-between items-center mb-4">
        <View>
          <Text className="text-xl font-bold text-white">{title}</Text>
          {subtitle && (
            <Text className="text-gray-400 text-sm">{subtitle}</Text>
          )}
        </View>
        {showViewAll && (
          <Text
            className="text-primary-400 font-medium text-sm"
            onPress={handleViewAll}
          >
            View All
          </Text>
        )}
      </View>

      {/* Products Grid */}
      <View className={`flex-row flex-wrap justify-between`}>
        {products.map((product) => (
          <View
            key={product.id}
            className={`${
              columns === 2 ? 'w-1/2' : 'w-1/3'
            } p-2`}
          >
            <ProductCard
              product={product}
              onPress={() => handleProductPress(product.id)}
              showActions={false}
            />
          </View>
        ))}
      </View>
    </View>
  );
};