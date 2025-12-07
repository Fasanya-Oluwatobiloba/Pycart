import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Heart } from 'lucide-react-native';
import { useCart } from '@/lib/providers/CartProvider';
import { useFavorites } from '@/lib/providers/FavoritesProvider';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Product } from '@/lib/constants/products';

interface ProductCardProps {
  product: Product;
  onPress?: () => void;
  variant?: 'grid' | 'list';
  showActions?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onPress,
  variant = 'grid',
  showActions = true,
}) => {
  const { addToCart, isInCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  const handleAddToCart = () => addToCart(product, 1);
  const handleFavorite = () => toggleFavorite(product.id);

  /* ──────────────────────────────
        LIST LAYOUT
  ─────────────────────────────── */
  if (variant === 'list') {
    return (
      <TouchableOpacity
        className="bg-dark-800 rounded-xl p-4 mb-3 flex-row"
        onPress={onPress}
        activeOpacity={0.7}
      >
        {/* IMAGE */}
        <View className="relative">
          <Image
            source={{ uri: product.images?.[0] }}
            className="w-24 h-24 rounded-lg"
            resizeMode="cover"
          />

          {product.discount && (
            <Badge variant="danger" size="sm" className="absolute -top-1 -right-1">
              -{product.discount}%
            </Badge>
          )}
        </View>

        {/* RIGHT SIDE */}
        <View className="flex-1 ml-4 justify-between">
          {/* TITLE + CATEGORY */}
          <View>
            <Text className="text-white font-bold text-base mb-1" numberOfLines={2}>
              {product.title}
            </Text>
            <Text className="text-gray-400 text-sm mb-2" numberOfLines={1}>
              {product.category}
            </Text>
          </View>

          {/* PRICE + ACTION */}
          <View className="flex-row justify-between items-center">
            <View>
              <Text className="text-primary-500 font-bold text-lg">
                ${product.price.toFixed(2)}
              </Text>

              {product.originalPrice ? (
                <Text className="text-gray-400 text-sm line-through">
                  ${product.originalPrice.toFixed(2)}
                </Text>
              ) : (
                <Text className="text-transparent text-sm">placeholder</Text>
              )}
            </View>

            <View className="flex-row space-x-2 items-center">
              {/* Favorite */}
              <TouchableOpacity onPress={handleFavorite} className="p-1">
                <Heart
                  size={20}
                  color={isFavorite(product.id) ? '#ef4444' : '#64748b'}
                  fill={isFavorite(product.id) ? '#ef4444' : 'transparent'}
                />
              </TouchableOpacity>

              {/* Add Button */}
              {showActions && !isInCart(product.id) && (
                <Button title="Add" size="sm" onPress={handleAddToCart} className="px-3" />
              )}
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  /* ──────────────────────────────
        GRID LAYOUT (FIXED HEIGHT)
  ─────────────────────────────── */

  return (
    <TouchableOpacity
      className="bg-dark-800 rounded-xl p-3 mb-3"
      onPress={onPress}
      activeOpacity={0.7}
      style={{ minHeight: 295 }} // Ensures equal card height
    >
      {/* IMAGE */}
      <View className="relative mb-3">
        <Image
          source={{ uri: product.images?.[0] }}
          className="w-full h-40 rounded-lg"
          resizeMode="cover"
        />

        {/* Discount */}
        {product.discount && (
          <Badge variant="danger" size="sm" className="absolute top-2 left-2">
            -{product.discount}%
          </Badge>
        )}

        {/* Favorite */}
        <TouchableOpacity
          className="absolute top-2 right-2 bg-dark-900/70 p-2 rounded-full"
          onPress={handleFavorite}
        >
          <Heart
            size={18}
            color={isFavorite(product.id) ? '#ef4444' : '#ffffff'}
            fill={isFavorite(product.id) ? '#ef4444' : 'transparent'}
          />
        </TouchableOpacity>
      </View>

      {/* TITLE + CATEGORY (fixed height container) */}
      <View style={{ minHeight: 20 }}>
        <Text className="text-white font-bold text-sm mb-1" numberOfLines={2}>
          {product.title}
        </Text>

        <Text className="text-gray-400 text-xs" numberOfLines={1}>
          {product.category}
        </Text>
      </View>

      {/* PRICE + RATING (fixed height container) */}
      <View
        className="flex-row justify-between items-center my-2"
      >
        <View>
          <Text className="text-primary-500 font-bold text-lg">
            ${product.price.toFixed(2)}
          </Text>

          {product.originalPrice ? (
            <Text className="text-gray-400 text-xs line-through">
              ${product.originalPrice.toFixed(2)}
            </Text>
          ) : (
            <Text className="text-gray-200 text-xs">No discount</Text>
          )}
        </View>

        {/* Rating */}
        <View className="flex-row items-center">
          <Text className="text-yellow-500 text-sm">★</Text>
          <Text className="text-gray-400 text-xs ml-1">
            {product.rating?.toFixed(1)}
          </Text>
        </View>
      </View>

      {/* ADD TO CART */}
      {showActions && (
        <Button
          title={isInCart(product.id) ? 'In Cart' : 'Add to Cart'}
          size="sm"
          onPress={handleAddToCart}
          variant={isInCart(product.id) ? 'outline' : 'primary'}
          disabled={isInCart(product.id)}
          className="w-full"
        />
      )}
    </TouchableOpacity>
  );
};
