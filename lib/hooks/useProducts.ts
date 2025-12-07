import { useState, useEffect, useCallback } from 'react';
import { products, Product } from '@/lib/constants/products';

type SortOption = 'featured' | 'price-low' | 'price-high' | 'rating' | 'newest';

interface UseProductsOptions {
  category?: string;
  searchQuery?: string;
  sortBy?: SortOption;
  priceRange?: [number, number];
  brands?: string[];
  inStockOnly?: boolean;
  minRating?: number;
  page?: number;
  limit?: number;
}

export const useProducts = (options: UseProductsOptions = {}) => {
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const filterProducts = useCallback(async (opts: UseProductsOptions) => {
    setLoading(true);
    setError(null);

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300));

      let result = [...products];

      // Filter by category
      if (opts.category && opts.category !== 'All') {
        result = result.filter(product => product.category === opts.category);
      }

      // Filter by search query
      if (opts.searchQuery) {
        const query = opts.searchQuery.toLowerCase();
        result = result.filter(product =>
          product.title.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query) ||
          product.tags.some(tag => tag.toLowerCase().includes(query))
        );
      }

      // Filter by price range
      if (opts.priceRange) {
        const [min, max] = opts.priceRange;
        result = result.filter(product => product.price >= min && product.price <= max);
      }

      // Filter by brands
      if (opts.brands && opts.brands.length > 0) {
        result = result.filter(product => opts.brands!.includes(product.brand));
      }

      // Filter by stock
      if (opts.inStockOnly) {
        result = result.filter(product => product.stock > 0);
      }

      // Filter by rating
      if (opts.minRating) {
        result = result.filter(product => product.rating >= opts.minRating!);
      }

      // Sort products
      switch (opts.sortBy) {
        case 'price-low':
          result.sort((a, b) => a.price - b.price);
          break;
        case 'price-high':
          result.sort((a, b) => b.price - a.price);
          break;
        case 'rating':
          result.sort((a, b) => b.rating - a.rating);
          break;
        case 'newest':
          result.sort((a, b) => b.id.localeCompare(a.id));
          break;
        default:
          result.sort((a, b) => (a.featured === b.featured ? 0 : a.featured ? -1 : 1));
          break;
      }

      // Pagination
      const page = opts.page || 1;
      const limit = opts.limit || 20;
      const startIndex = (page - 1) * limit;
      const paginatedResult = result.slice(startIndex, startIndex + limit);

      setFilteredProducts(paginatedResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to filter products');
      setFilteredProducts([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    filterProducts(options);
  }, [
    options.category,
    options.searchQuery,
    options.sortBy,
    options.priceRange,
    options.brands,
    options.inStockOnly,
    options.minRating,
    options.page,
    filterProducts
  ]);

  return {
    products: filteredProducts,
    loading,
    error,
    refetch: () => filterProducts(options),
    totalCount: products.length,
  };
};

// Helper function to get product by ID
export const useProduct = (id: string) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError(null);

      try {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 200));

        const foundProduct = products.find(p => p.id === id);
        
        if (foundProduct) {
          setProduct(foundProduct);
        } else {
          setError('Product not found');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch product');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  return { product, loading, error };
};