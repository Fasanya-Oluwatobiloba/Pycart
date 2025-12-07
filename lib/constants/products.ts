export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  category: string;
  brand: string;
  rating: number;
  reviewCount: number;
  stock: number;
  images: string[];
  specifications: Record<string, string>;
  tags: string[];
  featured: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  productCount: number;
}

export const categories: Category[] = [
  { id: '1', name: 'Electronics', icon: '🖥️', color: '#3b82f6', productCount: 156 },
  { id: '2', name: 'Fashion', icon: '👕', color: '#8b5cf6', productCount: 234 },
  { id: '3', name: 'Home & Living', icon: '🏠', color: '#10b981', productCount: 189 },
  { id: '4', name: 'Beauty', icon: '💄', color: '#ec4899', productCount: 142 },
  { id: '5', name: 'Sports', icon: '⚽', color: '#f59e0b', productCount: 98 },
  { id: '6', name: 'Books', icon: '📚', color: '#ef4444', productCount: 76 },
];

export const brands = [
  'Apple', 'Samsung', 'Nike', 'Adidas', 'Sony', 'Bose', 'LG', 'Microsoft', 'Amazon', 'Google'
];

export const products: Product[] = [
  {
    id: '1',
    title: 'Wireless Noise Cancelling Headphones',
    description: 'Premium over-ear headphones with active noise cancellation, 30-hour battery life, and crystal-clear audio quality. Perfect for travel, work, and entertainment.',
    price: 299.99,
    originalPrice: 349.99,
    discount: 14,
    category: 'Electronics',
    brand: 'Sony',
    rating: 4.8,
    reviewCount: 1245,
    stock: 45,
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90'
    ],
    specifications: {
      'Battery Life': '30 hours',
      'Connectivity': 'Bluetooth 5.0',
      'Noise Cancellation': 'Active',
      'Weight': '254g',
      'Charging': 'USB-C',
    },
    tags: ['wireless', 'noise-cancelling', 'bluetooth', 'audio'],
    featured: true,
  },
  {
    id: '2',
    title: 'Smart Watch Pro Series 8',
    description: 'Advanced smartwatch with health monitoring, GPS, waterproof design, and 2-day battery life. Track workouts, receive notifications, and manage your health.',
    price: 399.99,
    category: 'Electronics',
    brand: 'Apple',
    rating: 4.9,
    reviewCount: 2890,
    stock: 23,
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30',
      'https://images.unsplash.com/photo-1546868871-7041f2a55e12'
    ],
    specifications: {
      'Display': 'Always-On Retina',
      'Battery': '18 hours',
      'Water Resistance': '50m',
      'GPS': 'Built-in',
      'Health Sensors': 'ECG, Blood Oxygen',
    },
    tags: ['smartwatch', 'fitness', 'apple', 'wearable'],
    featured: true,
  },
  {
    id: '3',
    title: 'Premium Coffee Maker',
    description: 'Automatic coffee maker with built-in grinder, programmable settings, and thermal carafe. Brew barista-quality coffee at home with ease.',
    price: 189.99,
    originalPrice: 229.99,
    discount: 17,
    category: 'Home & Living',
    brand: 'Breville',
    rating: 4.6,
    reviewCount: 876,
    stock: 32,
    images: [
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085',
      'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e7'
    ],
    specifications: {
      'Capacity': '12 cups',
      'Grinder': 'Built-in',
      'Programmable': 'Yes',
      'Carafe': 'Thermal',
      'Warranty': '2 years',
    },
    tags: ['coffee', 'home', 'appliance', 'kitchen'],
    featured: false,
  },
  {
    id: '4',
    title: 'Running Shoes - Ultra Boost',
    description: 'Lightweight running shoes with responsive cushioning, breathable mesh upper, and durable rubber outsole. Perfect for marathon training and daily runs.',
    price: 149.99,
    category: 'Sports',
    brand: 'Adidas',
    rating: 4.7,
    reviewCount: 1543,
    stock: 67,
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa'
    ],
    specifications: {
      'Type': 'Running',
      'Weight': '280g',
      'Cushion': 'Boost',
      'Upper': 'Breathable Mesh',
      'Outsole': 'Continental Rubber',
    },
    tags: ['running', 'shoes', 'sports', 'fitness'],
    featured: true,
  },
  {
    id: '5',
    title: 'Gaming Laptop RTX 4070',
    description: 'High-performance gaming laptop with RTX 4070 GPU, 16GB RAM, 1TB SSD, and 240Hz display. Experience smooth gaming and professional content creation.',
    price: 1499.99,
    originalPrice: 1699.99,
    discount: 12,
    category: 'Electronics',
    brand: 'ASUS',
    rating: 4.9,
    reviewCount: 543,
    stock: 18,
    images: [
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302',
      'https://images.unsplash.com/photo-1542751110-97427bbecf20'
    ],
    specifications: {
      'Processor': 'Intel i7-13700H',
      'GPU': 'RTX 4070',
      'RAM': '16GB DDR5',
      'Storage': '1TB NVMe SSD',
      'Display': '15.6" 240Hz',
    },
    tags: ['gaming', 'laptop', 'rtx', 'performance'],
    featured: true,
  },
  {
    id: '6',
    title: 'Organic Skincare Set',
    description: 'Complete skincare set with cleanser, toner, serum, and moisturizer. Made with organic ingredients for all skin types. Vegan and cruelty-free.',
    price: 89.99,
    category: 'Beauty',
    brand: 'The Ordinary',
    rating: 4.5,
    reviewCount: 432,
    stock: 89,
    images: [
      'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6',
      'https://images.unsplash.com/photo-1556228578-9c360e1d8d34'
    ],
    specifications: {
      'Skin Type': 'All',
      'Ingredients': 'Organic',
      'Vegan': 'Yes',
      'Cruelty-Free': 'Yes',
      'Volume': 'Full Set',
    },
    tags: ['skincare', 'organic', 'beauty', 'vegan'],
    featured: false,
  },
];

export const featuredProducts = products.filter(product => product.featured);
export const trendingProducts = products.sort((a, b) => b.rating - a.rating).slice(0, 6);
export const discountedProducts = products.filter(product => product.discount).slice(0, 6);