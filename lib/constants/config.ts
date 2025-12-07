export const CONFIG = {
  // App Info
  APP_NAME: 'Picart',
  APP_VERSION: '1.0.0',
  
  // Storage Keys
  STORAGE_KEYS: {
    CART: '@picart_cart',
    FAVORITES: '@picart_favorites',
    USER: '@picart_user',
    THEME: '@picart_theme',
    RECENT_SEARCHES: '@picart_recent_searches',
    SETTINGS: '@picart_settings',
  },
  
  // API Configuration
  API: {
    BASE_URL: 'https://api.picart.com/v1',
    TIMEOUT: 10000,
    MAX_RETRIES: 3,
  },
  
  // Currency
  CURRENCY: {
    SYMBOL: '$',
    CODE: 'USD',
    LOCALE: 'en-US',
  },
  
  // Shipping
  SHIPPING: {
    FREE_THRESHOLD: 100,
    COST: 9.99,
    ESTIMATED_DAYS: {
      STANDARD: '3-5 business days',
      EXPRESS: '1-2 business days',
      FREE: '5-7 business days',
    },
  },
  
  // Tax
  TAX: {
    RATE: 0.08, // 8%
  },
  
  // Pagination
  PAGINATION: {
    PRODUCTS_PER_PAGE: 20,
    ORDERS_PER_PAGE: 10,
    REVIEWS_PER_PAGE: 5,
  },
  
  // Validation
  VALIDATION: {
    PASSWORD_MIN_LENGTH: 6,
    PHONE_REGEX: /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,4}[-\s.]?[0-9]{1,9}$/,
    EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },
  
  // Features
  FEATURES: {
    ENABLE_WISHLIST: true,
    ENABLE_REVIEWS: true,
    ENABLE_NOTIFICATIONS: true,
    ENABLE_BIOMETRICS: false,
  },
  
  // App Settings
  SETTINGS: {
    DEFAULT_THEME: 'dark',
    LANGUAGE: 'en',
    NOTIFICATIONS: true,
    BIOMETRICS: false,
  },
} as const;