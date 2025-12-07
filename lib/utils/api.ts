// Simplified API utility without axios type issues

const BASE_URL = 'https://api.picart.com/v1';

// Helper function for making API calls
export const api = {
  async get<T>(endpoint: string, token?: string): Promise<T> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'GET',
      headers,
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    return response.json();
  },

  async post<T>(endpoint: string, data: any, token?: string): Promise<T> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'POST',
      headers,
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    return response.json();
  },

  async put<T>(endpoint: string, data: any, token?: string): Promise<T> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'PUT',
      headers,
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    return response.json();
  },

  async delete<T>(endpoint: string, token?: string): Promise<T> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'DELETE',
      headers,
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    return response.json();
  },
};

// API endpoints
export const endpoints = {
  // Auth
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    logout: '/auth/logout',
    refresh: '/auth/refresh',
    forgotPassword: '/auth/forgot-password',
    resetPassword: '/auth/reset-password',
  },

  // Products
  products: {
    list: '/products',
    detail: (id: string) => `/products/${id}`,
    search: '/products/search',
    categories: '/products/categories',
    brands: '/products/brands',
    reviews: (productId: string) => `/products/${productId}/reviews`,
  },

  // Cart
  cart: {
    get: '/cart',
    add: '/cart/items',
    update: (itemId: string) => `/cart/items/${itemId}`,
    remove: (itemId: string) => `/cart/items/${itemId}`,
    clear: '/cart/clear',
  },

  // Orders
  orders: {
    list: '/orders',
    detail: (id: string) => `/orders/${id}`,
    create: '/orders',
    cancel: (id: string) => `/orders/${id}/cancel`,
  },

  // User
  user: {
    profile: '/user/profile',
    update: '/user/profile',
    addresses: '/user/addresses',
    paymentMethods: '/user/payment-methods',
    favorites: '/user/favorites',
  },
};

// Error handling
export const handleApiError = (error: unknown): string => {
  if (error instanceof Error) {
    return error.message;
  }
  
  if (typeof error === 'string') {
    return error;
  }
  
  return 'An unexpected error occurred';
};

// Helper to get auth token from storage
export const getAuthToken = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('auth_token');
  }
  return null;
};

// API service with token handling
export const apiService = {
  async getProducts(params?: Record<string, any>) {
    const token = getAuthToken();
    const queryString = params ? `?${new URLSearchParams(params).toString()}` : '';
    return api.get(`${endpoints.products.list}${queryString}`, token || undefined);
  },

  async getProduct(id: string) {
    const token = getAuthToken();
    return api.get(endpoints.products.detail(id), token || undefined);
  },

  async addToCart(productId: string, quantity: number = 1) {
    const token = getAuthToken();
    if (!token) throw new Error('Authentication required');
    
    return api.post(endpoints.cart.add, {
      product_id: productId,
      quantity,
    }, token);
  },

  async getCart() {
    const token = getAuthToken();
    if (!token) throw new Error('Authentication required');
    
    return api.get(endpoints.cart.get, token);
  },

  async login(email: string, password: string) {
    return api.post(endpoints.auth.login, { email, password });
  },

  async register(name: string, email: string, password: string) {
    return api.post(endpoints.auth.register, { name, email, password });
  },
};