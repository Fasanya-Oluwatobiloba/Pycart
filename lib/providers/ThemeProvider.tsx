import React, { createContext, useContext, useState, useEffect } from 'react';
import { StatusBar } from 'react-native';
import { storage } from '@/lib/utils/storage';
import { colors } from '@/lib/constants/colors';

type ThemeMode = 'light' | 'dark' | 'system';

interface ThemeContextType {
  theme: ThemeMode;
  isDarkMode: boolean;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => Promise<void>;
  colors: typeof colors;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>('dark');
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    loadTheme();
  }, []);

  useEffect(() => {
    updateThemeColors();
  }, [theme]);

  const loadTheme = async () => {
    try {
      const savedTheme = await storage.getTheme();
      if (savedTheme && ['light', 'dark', 'system'].includes(savedTheme)) {
        setThemeState(savedTheme as ThemeMode);
      }
    } catch (error) {
      console.error('Failed to load theme:', error);
    }
  };

  const updateThemeColors = () => {
    let darkMode = true;
    
    if (theme === 'system') {
      // Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      darkMode = prefersDark;
    } else {
      darkMode = theme === 'dark';
    }

    setIsDarkMode(darkMode);

    // Update document theme for web
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', darkMode);
      document.documentElement.style.colorScheme = darkMode ? 'dark' : 'light';
    }

    // Update status bar for mobile
    StatusBar.setBarStyle(darkMode ? 'light-content' : 'dark-content');
  };

  const setTheme = async (newTheme: ThemeMode) => {
    setThemeState(newTheme);
    await storage.saveTheme(newTheme);
  };

  const toggleTheme = async () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    await setTheme(newTheme);
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isDarkMode,
        toggleTheme,
        setTheme,
        colors,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};