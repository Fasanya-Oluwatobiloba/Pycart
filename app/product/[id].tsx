import { useState } from 'react';
import { View, Text, ScrollView, Image, Dimensions, Alert, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Heart, Star, Truck, Shield, ChevronRight } from 'lucide-react-native';
import { useCart } from '@/lib/providers/CartProvider';
import { useFavorites } from '@/lib/providers/FavoritesProvider';
import { products } from '@/lib/constants/products';
import { Button } from '@/components/ui/Button';
import { ProductImageGallery } from '@/components/product/ProductImageGallery';
import { ProductQuantity } from '@/components/product/ProductQuantity';
import { ScreenWrapper } from '@/components/layout/ScreenWrapper';

const { width } = Dimensions.get('window');

export default function ProductScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  
  const { addToCart, isInCart, getItemQuantity } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  // Find product by ID
  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <ScreenWrapper>
        <View className="flex-1 items-center justify-center p-6">
          <Text className="text-2xl font-bold text-white mb-2">Product Not Found</Text>
          <Text className="text-gray-400 text-center mb-8">
            The product you're looking for doesn't exist or has been removed.
          </Text>
          <Button title="Continue Shopping" onPress={() => router.back()} />
        </View>
      </ScreenWrapper>
    );
  }

  const isProductInCart = isInCart(product.id);
  const cartQuantity = getItemQuantity(product.id);

  const handleAddToCart = async () => {
    try {
      await addToCart(product, quantity);
      Alert.alert(
        'Added to Cart',
        `${quantity} × ${product.title} added to your cart`,
        [
          { text: 'Continue Shopping' },
          { text: 'View Cart', onPress: () => router.push('/(tabs)/Cart') }
        ]
      );
    } catch (error: any) {
      Alert.alert('Error', error?.message || 'Failed to add to cart');
    }
  };

  const handleBuyNow = async () => {
    try {
      await addToCart(product, quantity);
      router.push('/checkout');
    } catch (error: any) {
      Alert.alert('Error', error?.message || 'Failed to proceed');
    }
  };

  return (
    <ScreenWrapper>
      <ScrollView className="flex-1 bg-dark-900">
        {/* Image Gallery */}
        <ProductImageGallery 
          images={product.images}
          selectedIndex={selectedImage}
          onSelect={setSelectedImage}
        />

        <View className="px-6 pt-6 pb-8">
          {/* Product Header */}
          <View className="mb-4">
            <View className="flex-row justify-between items-start mb-2">
              <Text className="text-2xl font-bold text-white flex-1 mr-4">
                {product.title}
              </Text>
              <Button
                variant="ghost"
                onPress={() => toggleFavorite(product.id)}
                className="p-2"
                title=""
              >
                <Heart
                  size={24}
                  color={isFavorite(product.id) ? '#ef4444' : '#64748b'}
                  fill={isFavorite(product.id) ? '#ef4444' : 'transparent'}
                />
              </Button>
            </View>
            
            <View className="flex-row items-center mb-4">
              <View className="flex-row items-center mr-4">
                <Star size={16} color="#f59e0b" fill="#f59e0b" />
                <Text className="text-white ml-1 font-bold">{product.rating}</Text>
                <Text className="text-gray-400 ml-1">({product.reviewCount})</Text>
              </View>
              <Text className="text-gray-400">•</Text>
              <Text className="text-success text-white ml-2 font-bold">{product.stock} in stock</Text>
            </View>
          </View>

          {/* Price */}
          <View className="mb-6">
            <View className="flex-row items-center">
              <Text className="text-3xl font-bold text-white">
                ${product.price.toFixed(2)}
              </Text>
              {product.originalPrice && (
                <>
                  <Text className="text-gray-400 line-through ml-3">
                    ${product.originalPrice.toFixed(2)}
                  </Text>
                  <View className="bg-danger/20 px-2 py-1 rounded ml-3">
                    <Text className="text-danger text-red-700 font-bold text-sm">
                      -{product.discount}%
                    </Text>
                  </View>
                </>
              )}
            </View>
            <Text className="text-gray-400 mt-1">Tax included. Shipping calculated at checkout.</Text>
          </View>

          {/* Description */}
          <View className="mb-8">
            <Text className="text-lg font-bold text-white mb-3">Description</Text>
            <Text className="text-gray-400 leading-relaxed">{product.description}</Text>
          </View>

          {/* Specifications */}
          <View className="mb-8">
            <Text className="text-lg font-bold text-white mb-3">Specifications</Text>
            <View className="bg-dark-800 rounded-xl p-4">
              {Object.entries(product.specifications).map(([key, value]) => (
                <View key={key} className="flex-row justify-between py-2 border-b border-dark-700 last:border-0">
                  <Text className="text-gray-400">{key}</Text>
                  <Text className="text-white font-medium">{value}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Features */}
          <View className="mb-8">
            <Text className="text-lg font-bold text-white mb-4">Features</Text>
            <View className="gap-4">
              <View className="flex-row items-center">
                <View className="bg-primary-500/20 p-2 rounded-lg mr-3">
                  <Truck size={20} color="#8b5cf6" />
                </View>
                <View className="flex-1">
                  <Text className="text-white font-bold">Free Shipping</Text>
                  <Text className="text-gray-400 text-sm">On orders over $100</Text>
                </View>
              </View>
              <View className="flex-row items-center">
                <View className="bg-primary-500/20 p-2 rounded-lg mr-3">
                  <Shield size={20} color="#8b5cf6" />
                </View>
                <View className="flex-1">
                  <Text className="text-white font-bold">2-Year Warranty</Text>
                  <Text className="text-gray-400 text-sm">Extended protection available</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Quantity & Actions */}
          <View className="mb-8">
            <View className="flex-row items-center justify-between mb-6">
              <Text className="text-base font-bold text-white">Quantity</Text>
              <ProductQuantity
                quantity={quantity}
                onIncrease={() => setQuantity(prev => Math.min(prev + 1, product.stock))}
                onDecrease={() => setQuantity(prev => Math.max(1, prev - 1))}
                max={product.stock}
              />
            </View>

            <View className="gap-5">
              {isProductInCart ? (
                <>
                  <Button
                    title={`${cartQuantity} in Cart • View Cart`}
                    variant="outline"
                    onPress={() => router.push('/(tabs)/Cart')}
                  />
                  <Button
                    title="Buy Now"
                    onPress={handleBuyNow}
                    size="lg"
                  />
                </>
              ) : (
                <>
                  <Button
                    title="Add to Cart"
                    onPress={handleAddToCart}
                    variant="outline"
                    size="lg"
                  />
                  <Button
                    title="Buy Now"
                    onPress={handleBuyNow}
                    size="lg"
                  />
                </>
              )}
            </View>
          </View>

          {/* Recommendations */}
          <View>
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-lg font-bold text-white">You May Also Like</Text>
              <Button 
                variant="ghost" 
                title="See All" 
                rightIcon={<ChevronRight size={16} color="#64748b" />} 
                onPress={() => router.push('/product/category')}
              />
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {products
                .filter(p => p.id !== product.id && p.category === product.category)
                .slice(0, 3)
                .map(relatedProduct => (
                  <View key={relatedProduct.id} className="w-40 mr-4">
                    <TouchableOpacity 
                      onPress={() => router.push(`/product/${relatedProduct.id}`)}
                      className="bg-dark-800 rounded-xl p-3"
                    >
                      <Image
                        source={{ uri: relatedProduct.images[0] }}
                        className="w-full h-32 rounded-lg mb-3"
                        resizeMode="cover"
                      />
                      <Text className="text-white font-bold text-sm mb-1" numberOfLines={2}>
                        {relatedProduct.title}
                      </Text>
                      <Text className="text-primary-500 font-bold">
                        ${relatedProduct.price.toFixed(2)}
                      </Text>
                    </TouchableOpacity>
                  </View>
                ))}
            </ScrollView>
          </View>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}