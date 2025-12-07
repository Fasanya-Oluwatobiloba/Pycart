import { useState } from 'react';
import { View, Text, ScrollView, FlatList, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { Filter, ChevronDown } from 'lucide-react-native';
import { categories, products } from '@/lib/constants/products';
import { Button } from '@/components/ui/Button';
import { ProductCard } from '@/components/product/ProductCard';
import { ProductFilters } from '@/components/product/ProductFilters';
import { ProductSort, SortOption as ProductSortOption } from '@/components/product/ProductSort'; // Import the type
import { ScreenWrapper } from '@/components/layout/ScreenWrapper';

// Use the same type from ProductSort component
type SortOption = ProductSortOption;

export default function CategoryScreen() {
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [showFilters, setShowFilters] = useState(false);
    const [sortBy, setSortBy] = useState<SortOption>('featured');
    const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);
    const [selectedBrands, setSelectedBrands] = useState<string[]>([]);

    const filteredProducts = products.filter(product => {
        // Filter by category
        if (selectedCategory && product.category !== selectedCategory) return false;

        // Filter by price range
        if (product.price < priceRange[0] || product.price > priceRange[1]) return false;

        // Filter by brands
        if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) return false;

        return true;
    });

    // Sort products
    const sortedProducts = [...filteredProducts].sort((a, b) => {
        switch (sortBy) {
            case 'price-low':
                return a.price - b.price;
            case 'price-high':
                return b.price - a.price;
            case 'rating':
                return b.rating - a.rating;
            case 'newest':
                return b.id.localeCompare(a.id);
            case 'popular': // Add this case
                return b.reviewCount - a.reviewCount;
            default: // 'featured'
                return a.featured === b.featured ? 0 : a.featured ? -1 : 1;
        }
    });

    const brands = Array.from(new Set(products.map(p => p.brand)));

    return (
        <ScreenWrapper>
            <ScrollView className="flex-1 bg-dark-900">
                <View className="px-6 pt-12 pb-8">
                    {/* Header */}
                    <Text className="text-2xl font-bold text-white mb-6">Browse Categories</Text>

                    {/* Category Tabs */}
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-6">
                        <TouchableOpacity
                            className={`px-4 py-2 rounded-full mr-3 ${!selectedCategory ? 'bg-primary-500' : 'bg-dark-800'
                                }`}
                            onPress={() => setSelectedCategory(null)}
                        >
                            <Text className={`font-medium ${!selectedCategory ? 'text-white' : 'text-gray-400'
                                }`}>
                                All Products
                            </Text>
                        </TouchableOpacity>
                        {categories.map((category) => (
                            <TouchableOpacity
                                key={category.id}
                                className={`px-4 py-2 rounded-full mr-3 ${selectedCategory === category.name ? 'bg-primary-500' : 'bg-dark-800'
                                    }`}
                                onPress={() => setSelectedCategory(category.name)}
                                style={{ borderLeftWidth: 3, borderLeftColor: category.color }}
                            >
                                <Text className={`font-medium ${selectedCategory === category.name ? 'text-white' : 'text-gray-400'
                                    }`}>
                                    {category.name}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>

                    {/* Filters & Sort */}
                    <View className="flex-row justify-between items-center mb-6">
                        <Button
                            variant="outline"
                            title="Filters"
                            leftIcon={<Filter size={16} color="#64748b" />}
                            rightIcon={<ChevronDown size={16} color="#64748b" />}
                            onPress={() => setShowFilters(!showFilters)}
                        />
                        <ProductSort
                            sortBy={sortBy}
                            onSortChange={(value: SortOption) => setSortBy(value)} // Add explicit type
                        />
                    </View>

                    {/* Filters Panel */}
                    {showFilters && (
                        <View className="mb-6">
                            <ProductFilters
                                priceRange={priceRange}
                                onPriceChange={setPriceRange}
                                brands={brands}
                                selectedBrands={selectedBrands}
                                onBrandToggle={(brand: string) => {
                                    setSelectedBrands(prev =>
                                        prev.includes(brand)
                                            ? prev.filter(b => b !== brand)
                                            : [...prev, brand]
                                    );
                                }}
                                onClear={() => {
                                    setPriceRange([0, 2000]);
                                    setSelectedBrands([]);
                                }}
                            />
                        </View>
                    )}

                    {/* Results Header */}
                    <View className="flex-row justify-between items-center mb-4">
                        <Text className="text-lg font-bold text-white">
                            {selectedCategory || 'All Products'}
                        </Text>
                        <Text className="text-gray-400">{sortedProducts.length} products</Text>
                    </View>

                    {/* Products Grid */}
                    {sortedProducts.length > 0 ? (
                        <FlatList
                            data={sortedProducts}
                            renderItem={({ item }) => (
                                <View className="w-1/2 p-2">
                                    <ProductCard
                                        product={item}
                                        onPress={() => router.push(`/product/${item.id}`)}
                                    />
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
                            <Filter size={48} color="#475569" />
                            <Text className="text-xl font-bold text-white mt-4 mb-2">No products found</Text>
                            <Text className="text-gray-400 text-center mb-6">
                                Try adjusting your filters or browse different categories
                            </Text>
                            <Button
                                title="Clear Filters"
                                onPress={() => {
                                    setSelectedCategory(null);
                                    setPriceRange([0, 2000]);
                                    setSelectedBrands([]);
                                    setShowFilters(false);
                                }}
                            />
                        </View>
                    )}
                </View>
            </ScrollView>
        </ScreenWrapper>
    );
}