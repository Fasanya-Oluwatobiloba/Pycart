import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Package, Shield, Truck, RefreshCw } from 'lucide-react-native';
import { Product } from '@/lib/constants/products';
import { Badge } from '@/components/ui/Badge';

interface ProductDetailsProps {
  product: Product;
  expanded?: boolean;
}

export const ProductDetails: React.FC<ProductDetailsProps> = ({
  product,
  expanded = false,
}) => {
  const specifications = Object.entries(product.specifications);

  if (expanded) {
    return (
      <ScrollView className="bg-dark-900">
        <View className="p-6">
          {/* Description */}
          <View className="mb-8">
            <Text className="text-xl font-bold text-white mb-4">
              Description
            </Text>
            <Text className="text-gray-400 leading-relaxed">
              {product.description}
            </Text>
          </View>

          {/* Specifications */}
          {specifications.length > 0 && (
            <View className="mb-8">
              <Text className="text-xl font-bold text-white mb-4">
                Specifications
              </Text>
              <View className="bg-dark-800 rounded-xl p-4">
                {specifications.map(([key, value]) => (
                  <View
                    key={key}
                    className="flex-row justify-between py-3 border-b border-dark-700 last:border-0"
                  >
                    <Text className="text-gray-400">{key}</Text>
                    <Text className="text-white font-medium">{value}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Features */}
          <View className="mb-8">
            <Text className="text-xl font-bold text-white mb-4">
              Features
            </Text>
            <View className="space-y-4">
              <View className="flex-row items-start">
                <View className="bg-primary-500/20 p-2 rounded-lg mr-3">
                  <Package size={20} color="#8b5cf6" />
                </View>
                <View className="flex-1">
                  <Text className="text-white font-bold mb-1">
                    Premium Quality
                  </Text>
                  <Text className="text-gray-400 text-sm">
                    Made with high-quality materials for lasting durability
                  </Text>
                </View>
              </View>

              <View className="flex-row items-start">
                <View className="bg-primary-500/20 p-2 rounded-lg mr-3">
                  <Shield size={20} color="#8b5cf6" />
                </View>
                <View className="flex-1 space-y-3">
                  <Text className="text-white font-bold mb-1">
                    2-Year Warranty
                  </Text>
                  <Text className="text-gray-400 text-sm">
                    Extended protection with easy claims process
                  </Text>
                </View>
              </View>

              <View className="flex-row items-start">
                <View className="bg-primary-500/20 p-2 rounded-lg mr-3">
                  <Truck size={20} color="#8b5cf6" />
                </View>
                <View className="flex-1">
                  <Text className="text-white font-bold mb-1">
                    Fast & Free Shipping
                  </Text>
                  <Text className="text-gray-400 text-sm">
                    2-3 day delivery on all orders over $100
                  </Text>
                </View>
              </View>

              <View className="flex-row items-start">
                <View className="bg-primary-500/20 p-2 rounded-lg mr-3">
                  <RefreshCw size={20} color="#8b5cf6" />
                </View>
                <View className="flex-1">
                  <Text className="text-white font-bold mb-1">
                    30-Day Returns
                  </Text>
                  <Text className="text-gray-400 text-sm">
                    Easy returns within 30 days of purchase
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Tags */}
          {product.tags.length > 0 && (
            <View className="mb-8">
              <Text className="text-xl font-bold text-white mb-4">
                Product Tags
              </Text>
              <View className="flex-row flex-wrap">
                {product.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    size="sm"
                    className="mr-2 mb-2"
                  >
                    {tag}
                  </Badge>
                ))}
              </View>
            </View>
          )}

          {/* Additional Info */}
          <View className="bg-dark-800 rounded-xl p-6">
            <Text className="text-white font-bold text-lg mb-4">
              Additional Information
            </Text>
            <View className="space-y-3">
              <View className="flex-row justify-between">
                <Text className="text-gray-400">Brand</Text>
                <Text className="text-white font-medium">{product.brand}</Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-gray-400">Category</Text>
                <Text className="text-white font-medium">{product.category}</Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-gray-400">Stock</Text>
                <Text className="text-success font-medium">
                  {product.stock} units available
                </Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-gray-400">SKU</Text>
                <Text className="text-white font-medium">{product.id}</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    );
  }

  // Compact view
  return (
    <View className="p-4 bg-dark-800 rounded-xl">
      {/* Quick Details */}
      <View className="mb-4">
        <Text className="text-white font-bold text-lg mb-2">
          Quick Details
        </Text>
        <Text className="text-gray-400" numberOfLines={3}>
          {product.description}
        </Text>
      </View>

      {/* Key Specifications */}
      {specifications.length > 0 && (
        <View className="mb-4">
          <Text className="text-white font-bold mb-2">Key Specs</Text>
          <View className="flex-row flex-wrap">
            {specifications.slice(0, 3).map(([key, value]) => (
              <View
                key={key}
                className="bg-dark-700 rounded-lg px-3 py-1.5 mr-2 mb-2"
              >
                <Text className="text-gray-400 text-xs">{key}</Text>
                <Text className="text-white text-sm font-medium">{value}</Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* Tags */}
      {product.tags.length > 0 && (
        <View>
          <Text className="text-white font-bold mb-2">Tags</Text>
          <View className="flex-row flex-wrap">
            {product.tags.slice(0, 5).map((tag) => (
              <Badge
                key={tag}
                variant="outline"
                size="sm"
                className="mr-2 mb-2"
              >
                {tag}
              </Badge>
            ))}
          </View>
        </View>
      )}
    </View>
  );
};