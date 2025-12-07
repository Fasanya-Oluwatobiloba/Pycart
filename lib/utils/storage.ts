import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
    CART: '@picart_cart',
    FAVORITES: '@picart_favorites',
    USER: '@picart_user',
    THEME: '@picart_theme',
    RECENT_SEARCHES: '@picart_recent_searches',
} as const;

export const storage = {
    // Cart Operations
    async getCart() {
        try {
            const json = await AsyncStorage.getItem(STORAGE_KEYS.CART);
            return json ? JSON.parse(json) : [];
        } catch (error) {
            console.error('Failed to get cart:', error);
            return [];
        }
    },

    async saveCart(cart: any[]) {
        try {
            await AsyncStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
        } catch (error) {
            console.error('Failed to save cart:', error);
        }
    },

    async clearCart() {
        try {
            await AsyncStorage.removeItem(STORAGE_KEYS.CART);
        } catch (error) {
            console.error('Failed to clear cart:', error);
        }
    },

    // Favorites Operations
    async getFavorites() {
        try {
            const json = await AsyncStorage.getItem(STORAGE_KEYS.FAVORITES);
            return json ? JSON.parse(json) : [];
        } catch (error) {
            console.error('Failed to get favorites:', error);
            return [];
        }
    },

    async saveFavorites(favorites: string[]) {
        try {
            await AsyncStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
        } catch (error) {
            console.error('Failed to save favorites:', error);
        }
    },

    async toggleFavorite(productId: string) {
        try {
            const favorites = await this.getFavorites();
            const newFavorites = favorites.includes(productId)
                ? favorites.filter((id: string) => id !== productId)
                : [...favorites, productId];
            await this.saveFavorites(newFavorites);
            return newFavorites;
        } catch (error) {
            console.error('Failed to toggle favorite:', error);
            return [];
        }
    },

    // User Operations
    // User Operations
    async getUser() {
        try {
            const json = await AsyncStorage.getItem(STORAGE_KEYS.USER);
            return json ? JSON.parse(json) : null;
        } catch (error) {
            console.error('Failed to get user:', error);
            return null;
        }
    },

    async saveUser(user: any) {
        try {
            await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
        } catch (error) {
            console.error('Failed to save user:', error);
        }
    },

    // Token Helpers
    async getToken() {
        try {
            const json = await AsyncStorage.getItem(STORAGE_KEYS.USER);
            const user = json ? JSON.parse(json) : null;
            return user?.token || null;
        } catch (error) {
            console.error("Failed to get token:", error);
            return null;
        }
    },

    async saveToken(token: string) {
        try {
            const json = await AsyncStorage.getItem(STORAGE_KEYS.USER);
            const user = json ? JSON.parse(json) : {};
            user.token = token;
            await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
        } catch (error) {
            console.error("Failed to save token:", error);
        }
    },

    async removeToken() {
        try {
            const json = await AsyncStorage.getItem(STORAGE_KEYS.USER);
            const user = json ? JSON.parse(json) : {};
            delete user.token;
            await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
        } catch (error) {
            console.error("Failed to remove token:", error);
        }
    },

    async logout() {
        try {
            await AsyncStorage.removeItem(STORAGE_KEYS.USER);
        } catch (error) {
            console.error('Failed to logout:', error);
        }
    },


    // Theme Operations
    async getTheme() {
        try {
            const theme = await AsyncStorage.getItem(STORAGE_KEYS.THEME);
            return theme || 'dark';
        } catch (error) {
            console.error('Failed to get theme:', error);
            return 'dark';
        }
    },

    async saveTheme(theme: string) {
        try {
            await AsyncStorage.setItem(STORAGE_KEYS.THEME, theme);
        } catch (error) {
            console.error('Failed to save theme:', error);
        }
    },

    // Recent Searches
    async getRecentSearches() {
        try {
            const json = await AsyncStorage.getItem(STORAGE_KEYS.RECENT_SEARCHES);
            return json ? JSON.parse(json) : [];
        } catch (error) {
            console.error('Failed to get recent searches:', error);
            return [];
        }
    },

    async saveRecentSearches(searches: string[]) {
        try {
            await AsyncStorage.setItem(STORAGE_KEYS.RECENT_SEARCHES, JSON.stringify(searches));
        } catch (error) {
            console.error('Failed to save recent searches:', error);
        }
    },

    async addRecentSearch(search: string) {
        try {
            const searches = await this.getRecentSearches();
            const filtered = searches.filter((s: string) => s !== search);
            const newSearches = [search, ...filtered].slice(0, 10);
            await this.saveRecentSearches(newSearches);
            return newSearches;
        } catch (error) {
            console.error('Failed to add recent search:', error);
            return [];
        }
    },

    // Clear All Data
    async clearAll() {
        try {
            await AsyncStorage.multiRemove(Object.values(STORAGE_KEYS));
        } catch (error) {
            console.error('Failed to clear all storage:', error);
        }
    },

    // Storage Info
    async getInfo() {
        try {
            const keys = await AsyncStorage.getAllKeys();
            const info = await AsyncStorage.multiGet(keys);
            return info.reduce((acc, [key, value]) => {
                acc[key] = value ? JSON.parse(value) : null;
                return acc;
            }, {} as Record<string, any>);
        } catch (error) {
            console.error('Failed to get storage info:', error);
            return {};
        }
    },
};