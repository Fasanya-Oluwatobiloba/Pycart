import { useState, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, FlatList, TouchableOpacity } from 'react-native';
import { Search, X, Clock, TrendingUp } from 'lucide-react-native';
import { useDebounce } from '@/lib/hooks/useDebounce';
import { useCart } from '@/lib/providers/CartProvider';
import { useFavorites } from '@/lib/providers/FavoritesProvider';
import { storage } from '@/lib/utils/storage';
import { products, categories } from '@/lib/constants/products';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ProductCard } from '@/components/product/ProductCard';
import { ScreenWrapper } from '@/components/layout/ScreenWrapper';

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [trendingSearches] = useState(['Headphones', 'Smart Watch', 'Coffee', 'Running Shoes']);
  const [searchResults, setSearchResults] = useState(products);
  const [isSearching, setIsSearching] = useState(false);
  const debouncedSearch = useDebounce(searchQuery, 300);

  const loadRecentSearches = async () => {
    const searches = await storage.getRecentSearches();
    setRecentSearches(searches);
  };

  useEffect(() => {
    loadRecentSearches();
  }, []);

  const performSearch = useCallback(async (query: string) => {
    if (!query.trim()) {
      setSearchResults(products);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    
    // Save search to recent searches
    await storage.addRecentSearch(query);
    await loadRecentSearches();

    // Filter products
    const filtered = products.filter(product => 
      product.title.toLowerCase().includes(query.toLowerCase()) ||
      product.description.toLowerCase().includes(query.toLowerCase()) ||
      product.category.toLowerCase().includes(query.toLowerCase()) ||
      product.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
    );

    setSearchResults(filtered);
    setIsSearching(false);
  }, []);

  useEffect(() => {
    performSearch(debouncedSearch);
  }, [debouncedSearch, performSearch]);

  const clearSearch = () => {
    setSearchQuery('');
    setSearchResults(products);
  };

  const handleRecentSearch = (search: string) => {
    setSearchQuery(search);
  };

  const clearRecentSearches = async () => {
    await storage.saveRecentSearches([]);
    setRecentSearches([]);
  };

  return (
    <ScreenWrapper>
      <ScrollView className="flex-1 bg-dark-900">
        <View className="px-6 pt-12 pb-8">
          {/* Search Header */}
          <Text className="text-2xl font-bold text-white mb-6">Search Products</Text>

          {/* Search Input */}
          <View className="mb-8">
            <Input
              placeholder="What are you looking for?"
              value={searchQuery}
              onChangeText={setSearchQuery}
              leftIcon={<Search size={20} color="#64748b" />}
              rightIcon={
                searchQuery ? (
                  <Button variant="ghost" size="sm" onPress={clearSearch} title={''}>
                    <X size={20} color="#64748b" />
                  </Button>
                ) : null
              }
            />
          </View>

          {/* Search Results */}
          {searchQuery ? (
            <View>
              <View className="flex-row justify-between items-center mb-4">
                <Text className="text-lg font-bold text-white">
                  {isSearching ? 'Searching...' : `Results (${searchResults.length})`}
                </Text>
                {searchQuery && (
                  <Text className="text-gray-400">"{searchQuery}"</Text>
                )}
              </View>

              {searchResults.length > 0 ? (
                <FlatList
                  data={searchResults}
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
              ) : (
                <View className="items-center py-12">
                  <Search size={48} color="#475569" />
                  <Text className="text-xl font-bold text-white mt-4 mb-2">No results found</Text>
                  <Text className="text-gray-400 text-center">
                    Try different keywords or browse categories
                  </Text>
                </View>
              )}
            </View>
          ) : (
            /* Browse Section */
            <View>
              {/* Recent Searches */}
              {recentSearches.length > 0 && (
                <View className="mb-8">
                  <View className="flex-row justify-between items-center mb-4">
                    <View className="flex-row items-center">
                      <Clock size={18} color="#64748b" className="mr-2" />
                      <Text className="text-lg font-bold text-white">Recent Searches</Text>
                    </View>
                    <Button
                      variant="ghost"
                      title="Clear"
                      size="sm"
                      onPress={clearRecentSearches}
                    />
                  </View>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {recentSearches.map((search, index) => (
                      <TouchableOpacity
                        key={index}
                        className="bg-dark-800 rounded-full px-4 py-2 mr-3"
                        onPress={() => handleRecentSearch(search)}
                      >
                        <Text className="text-white">{search}</Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>
              )}

              {/* Trending Searches */}
              <View className="mb-8">
                <View className="flex-row items-center mb-4">
                  <TrendingUp size={18} color="#64748b" className="mr-2" />
                  <Text className="text-lg font-bold text-white">Trending Now</Text>
                </View>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  {trendingSearches.map((search, index) => (
                    <TouchableOpacity
                      key={index}
                      className="bg-primary-500/20 rounded-full px-4 py-2 mr-3"
                      onPress={() => handleRecentSearch(search)}
                    >
                      <Text className="text-primary-400">{search}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>

              {/* Categories */}
              <View>
                <Text className="text-lg font-bold text-white mb-4">Browse Categories</Text>
                <View className="flex-row flex-wrap">
                  {categories.map((category) => (
                    <TouchableOpacity
                      key={category.id}
                      className="w-1/2 p-2"
                      onPress={() => handleRecentSearch(category.name)}
                    >
                      <View 
                        className="bg-dark-800 rounded-xl p-4 items-center"
                        style={{ borderLeftWidth: 4, borderLeftColor: category.color }}
                      >
                        <Text className="text-2xl mb-2">{category.icon}</Text>
                        <Text className="text-white font-bold text-center">{category.name}</Text>
                        <Text className="text-gray-400 text-sm">{category.productCount} items</Text>
                      </View>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </View>
          )}
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}