import React from 'react';
import { View, TouchableOpacity, Text, Dimensions } from 'react-native';
import { usePathname, useRouter } from 'expo-router'; // Add usePathname
import { Home, Search, ShoppingCart, Heart, User } from 'lucide-react-native';
import { useCart } from '@/lib/providers/CartProvider';
import { useFavorites } from '@/lib/providers/FavoritesProvider';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const TAB_BAR_HEIGHT = 60;
const ICON_SIZE = 24;

interface TabBarProps {
  activeTintColor?: string;
  inactiveTintColor?: string;
  backgroundColor?: string;
}

export const BottomTabBar: React.FC<TabBarProps> = ({
  activeTintColor = '#8b5cf6',
  inactiveTintColor = '#64748b',
  backgroundColor = '#1e293b',
}) => {
  const router = useRouter();
  const pathname = usePathname(); // Correct hook for getting current path
  const { totalItems } = useCart();
  const { favorites } = useFavorites();

  const tabs = [
    {
      name: 'Home',
      icon: Home,
      route: '/(tabs)',
      badge: null,
    },
    {
      name: 'Search',
      icon: Search,
      route: '/(tabs)/search',
      badge: null,
    },
    {
      name: 'Cart',
      icon: ShoppingCart,
      route: '/(tabs)/cart',
      badge: totalItems > 0 ? totalItems : null,
    },
    {
      name: 'Favorites',
      icon: Heart,
      route: '/(tabs)/favorites',
      badge: favorites.length > 0 ? favorites.length : null,
    },
    {
      name: 'Profile',
      icon: User,
      route: '/(tabs)/profile',
      badge: null,
    },
  ];

  const isActive = (tabRoute: string) => {
    return pathname === tabRoute || pathname?.startsWith(tabRoute);
  };

  return (
    <View
      className="flex-row items-center border-t border-dark-700"
      style={{
        height: TAB_BAR_HEIGHT,
        backgroundColor,
      }}
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const active = isActive(tab.route);
        const color = active ? activeTintColor : inactiveTintColor;

        return (
          <TouchableOpacity
            key={tab.name}
            className="flex-1 items-center justify-center"
            onPress={() => router.push(tab.route as any)}
            activeOpacity={0.7}
          >
            <View className="relative">
              <Icon size={ICON_SIZE} color={color} />
              
              {tab.badge && (
                <View className="absolute -top-2 -right-2 bg-danger rounded-full min-w-5 h-5 items-center justify-center px-1">
                  <Text className="text-white text-xs font-bold">
                    {tab.badge > 99 ? '99+' : tab.badge}
                  </Text>
                </View>
              )}
            </View>
            
            <Text
              className={`text-xs mt-1 ${active ? 'font-semibold' : 'font-normal'}`}
              style={{ color }}
            >
              {tab.name}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};