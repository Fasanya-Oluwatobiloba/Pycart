import { useState } from 'react';
import { View, Text, ScrollView, Image, FlatList, RefreshControl } from 'react-native';
import { Link } from 'expo-router';
import { Search, Filter, ChevronRight, ShoppingCart } from 'lucide-react-native';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ProductCard } from '@/components/product/ProductCard';
import { CategoryGrid } from '@/components/marketing/CategoryGrid';
import { HeroBanner } from '@/components/marketing/HeroBanner';
import { FeaturedProducts } from '@/components/marketing/FeaturedProducts';
import { products, categories } from '@/lib/constants/products';
import { useCart } from '@/lib/providers/CartProvider';
import { ScreenWrapper } from '@/components/layout/ScreenWrapper';

export default function HomeScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const { items } = useCart();

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <ScreenWrapper>
      <ScrollView 
        className="flex-1 bg-dark-900"
        refreshControl={
          <RefreshControl 
            refreshing={refreshing} 
            onRefresh={onRefresh}
            tintColor="#8b5cf6"
          />
        }
      >
        {/* Header */}
        <View className="pt-12 px-6 pb-4">
          <View className="flex-row justify-between items-center mb-4">
            <View>
              <Text className="text-3xl font-bold text-white">Hello 👋</Text>
              <Text className="text-gray-400">Welcome to Picart</Text>
            </View>
            <Link href="/(tabs)/Cart" asChild>
              <Button variant="ghost" className="relative" title={''}>
                <View className="absolute -top-1 -right-1 bg-danger rounded-full w-5 h-5 items-center justify-center">
                  <Text className="text-white text-xs font-bold">{items.length}</Text>
                </View>
                <ShoppingCart size={24} color="#64748b" />
              </Button>
            </Link>
          </View>

          {/* Search Bar */}
          <View className="mb-6">
            <Input
              placeholder="Search products..."
              value={searchQuery}
              onChangeText={setSearchQuery}
              leftIcon={<Search size={20} color="#64748b" />}
              rightIcon={
                <Button variant="ghost" size="sm" title={''}>
                  <Filter size={20} color="#64748b" />
                </Button>
              }
            />
          </View>
        </View>

        {/* Hero Banner */}
        <View className="mb-8 px-6">
          <HeroBanner />
        </View>

        {/* Categories */}
        <View className="mb-8">
          <View className="flex-row justify-between items-center px-6 mb-4">
            <Text className="text-xl font-bold text-white">Categories</Text>
            <Link href="/product/category" asChild>
              <Button variant="ghost" title="See All" rightIcon={<ChevronRight size={16} color="#64748b" />} />
            </Link>
          </View>
          <CategoryGrid categories={categories} />
        </View>

        {/* Featured Products */}
        <View className="mb-8">
          <View className="flex-row justify-between items-center px-6 mb-4">
            <Text className="text-xl font-bold text-white">Featured Products</Text>
            <Link href="/product/category" asChild>
              <Button variant="ghost" title="See All" rightIcon={<ChevronRight size={16} color="#64748b" />} />
            </Link>
          </View>
          <FeaturedProducts products={products.filter(p => p.featured)} />
        </View>

        {/* Category Filter */}
        <View className="mb-6">
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="px-6">
            {['All', ...categories.map(c => c.name)].map((category) => (
              <Button
                key={category}
                title={category}
                variant={selectedCategory === category ? 'primary' : 'outline'}
                size="sm"
                className={`mr-3 ${selectedCategory === category ? '' : 'border-dark-600'}`}
                onPress={() => setSelectedCategory(category)}
              />
            ))}
          </ScrollView>
        </View>

        {/* Products Grid */}
        <View className="px-6 pb-8">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-xl font-bold text-white">
              {selectedCategory === 'All' ? 'All Products' : selectedCategory}
            </Text>
            <Text className="text-gray-400">{filteredProducts.length} items</Text>
          </View>

          <FlatList
            data={filteredProducts}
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