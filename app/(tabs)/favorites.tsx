import { View, Text, ScrollView, FlatList } from 'react-native';
import { Heart, ShoppingBag } from 'lucide-react-native';
import { useFavorites } from '@/lib/providers/FavoritesProvider';
import { products } from '@/lib/constants/products';
import { Button } from '@/components/ui/Button';
import { ProductCard } from '@/components/product/ProductCard';
import { ScreenWrapper } from '@/components/layout/ScreenWrapper';

export default function FavoritesScreen() {
  const { favorites } = useFavorites();
  const favoriteProducts = products.filter(product => favorites.includes(product.id));

  if (favoriteProducts.length === 0) {
    return (
      <ScreenWrapper>
        <View className="flex-1 bg-dark-900 items-center justify-center p-6">
          <View className="items-center">
            <View className="bg-dark-800 p-8 rounded-full mb-6">
              <Heart size={64} color="#475569" />
            </View>
            <Text className="text-2xl font-bold text-white mb-2">No favorites yet</Text>
            <Text className="text-gray-400 text-center mb-8">
              Tap the heart icon on any product to add it to your favorites
            </Text>
            <Button
              title="Browse Products"
              leftIcon={<ShoppingBag size={20} color="#ffffff" />}
              onPress={() => {}}
            />
          </View>
        </View>
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper>
      <ScrollView className="flex-1 bg-dark-900">
        <View className="px-6 pt-12 pb-8">
          <View className="mb-6">
            <Text className="text-2xl font-bold text-white">My Favorites</Text>
            <Text className="text-gray-400">{favoriteProducts.length} items</Text>
          </View>

          <FlatList
            data={favoriteProducts}
            renderItem={({ item }) => (
              <View className="w-1/2 p-2">
                <ProductCard product={item} />
              </View>
            )}
            keyExtractor={(item) => item.id}
            numColumns={2}
            scrollEnabled={false}
            contentContainerStyle={{ paddingBottom: 100 }}
            columnWrapperStyle={{ justifyContent: 'space-between' }}
          />
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}