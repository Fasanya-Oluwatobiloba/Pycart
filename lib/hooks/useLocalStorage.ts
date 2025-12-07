import { useState, useEffect, useCallback } from 'react';
import { storage } from '@/lib/utils/storage';

export const useLocalStorage = <T>(
  key: string,
  initialValue: T
): [T, (value: T | ((val: T) => T)) => Promise<void>, boolean] => {
  const [storedValue, setStoredValue] = useState<T>(initialValue);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadValue = async () => {
      try {
        const item = await storage.getUser(); // Using user storage as example
        if (item) {
          setStoredValue(JSON.parse(item as any) as T);
        }
      } catch (error) {
        console.error(`Error loading ${key} from storage:`, error);
      } finally {
        setLoading(false);
      }
    };

    loadValue();
  }, [key]);

  const setValue = useCallback(async (value: T | ((val: T) => T)) => {
    try {
      const valueToStore =
        value instanceof Function ? value(storedValue) : value;
      
      setStoredValue(valueToStore);
      await storage.saveUser(valueToStore as any);
    } catch (error) {
      console.error(`Error saving ${key} to storage:`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setValue, loading];
};

// Specialized hooks
export const useCartStorage = () => {
  const [cart, setCart, loading] = useLocalStorage<any[]>('cart', []);
  return { cart, setCart, loading };
};

export const useFavoritesStorage = () => {
  const [favorites, setFavorites, loading] = useLocalStorage<string[]>('favorites', []);
  return { favorites, setFavorites, loading };
};

export const useThemeStorage = () => {
  const [theme, setTheme, loading] = useLocalStorage<string>('theme', 'dark');
  return { theme, setTheme, loading };
};