import React from 'react';
import { View, Text, TouchableOpacity, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, MoreVertical, Bell, Search, ShoppingCart } from 'lucide-react-native';
import { useCart } from '@/lib/providers/CartProvider';

interface HeaderProps {
  title?: string;
  showBackButton?: boolean;
  showCart?: boolean;
  showSearch?: boolean;
  showNotifications?: boolean;
  showMenu?: boolean;
  rightContent?: React.ReactNode;
  backgroundColor?: string;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  showBackButton = true,
  showCart = true,
  showSearch = true,
  showNotifications = true,
  showMenu = true,
  rightContent,
  backgroundColor = '#1e293b',
}) => {
  const router = useRouter();
  const { totalItems } = useCart();

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    }
  };

  return (
    <View
      className="pt-12 pb-4 px-4 border-b border-dark-700"
      style={{ backgroundColor }}
    >
      <StatusBar barStyle="light-content" backgroundColor={backgroundColor} />
      
      <View className="flex-row items-center justify-between">
        {/* Left Section */}
        <View className="flex-row items-center flex-1">
          {showBackButton && router.canGoBack() && (
            <TouchableOpacity
              onPress={handleBack}
              className="mr-4 p-2 -ml-2"
              hitSlop={{ top: 10, right: 10, bottom: 10, left: 10 }}
            >
              <ArrowLeft size={24} color="#ffffff" />
            </TouchableOpacity>
          )}
          
          {title && (
            <Text className="text-xl font-bold text-white flex-1" numberOfLines={1}>
              {title}
            </Text>
          )}
        </View>

        {/* Right Section */}
        <View className="flex-row items-center space-x-2">
          {rightContent ? (
            rightContent
          ) : (
            <>
              {showSearch && (
                <TouchableOpacity
                  onPress={() => router.push('/(tabs)/search')}
                  className="p-2"
                  hitSlop={{ top: 10, right: 10, bottom: 10, left: 10 }}
                >
                  <Search size={22} color="#ffffff" />
                </TouchableOpacity>
              )}
              
              {showNotifications && (
                <TouchableOpacity
                  onPress={() => {}}
                  className="p-2 relative"
                  hitSlop={{ top: 10, right: 10, bottom: 10, left: 10 }}
                >
                  <Bell size={22} color="#ffffff" />
                  <View className="absolute top-1 right-1 w-2 h-2 bg-danger rounded-full" />
                </TouchableOpacity>
              )}
              
              {showCart && (
                <TouchableOpacity
                  onPress={() => router.push('/(tabs)/Cart')}
                  className="p-2 relative"
                  hitSlop={{ top: 10, right: 10, bottom: 10, left: 10 }}
                >
                  <ShoppingCart size={22} color="#ffffff" />
                  {totalItems > 0 && (
                    <View className="absolute -top-1 -right-1 bg-danger rounded-full w-5 h-5 items-center justify-center">
                      <Text className="text-white text-xs font-bold">
                        {totalItems > 99 ? '99+' : totalItems}
                      </Text>
                    </View>
                  )}
                </TouchableOpacity>
              )}
              
              {showMenu && (
                <TouchableOpacity
                  onPress={() => {}}
                  className="p-2"
                  hitSlop={{ top: 10, right: 10, bottom: 10, left: 10 }}
                >
                  <MoreVertical size={22} color="#ffffff" />
                </TouchableOpacity>
              )}
            </>
          )}
        </View>
      </View>
    </View>
  );
};