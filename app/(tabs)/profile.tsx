import { useState } from 'react';
import { View, Text, ScrollView, Image, Alert, TouchableOpacity } from 'react-native';
import { Link, router } from 'expo-router';
import { User, Settings, Package, Heart, LogOut, CreditCard, MapPin, Bell, HelpCircle, Shield } from 'lucide-react-native';
import { useAuth } from '@/lib/providers/AuthProvider';
import { useCart } from '@/lib/providers/CartProvider';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ScreenWrapper } from '@/components/layout/ScreenWrapper';

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const { items } = useCart();
  const [loading, setLoading] = useState(false);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: async () => {
            setLoading(true);
            await logout();
            setLoading(false);
            router.replace('/(auth)/LoginScreen');
          }
        }
      ]
    );
  };

  const menuItems = [
    {
      title: 'My Orders',
      icon: <Package size={24} color="#8b5cf6" />,
      subtitle: 'Track & view orders',
      route: '/orders',
    },
    {
      title: 'Favorites',
      icon: <Heart size={24} color="#ef4444" />,
      subtitle: 'Saved items',
      route: '/(tabs)/favorites',
    },
    {
      title: 'Addresses',
      icon: <MapPin size={24} color="#10b981" />,
      subtitle: 'Manage addresses',
      route: '/settings/address',
    },
    {
      title: 'Payment Methods',
      icon: <CreditCard size={24} color="#3b82f6" />,
      subtitle: 'Cards & wallets',
      route: '/settings/payment-methods',
    },
    {
      title: 'Notifications',
      icon: <Bell size={24} color="#f59e0b" />,
      subtitle: 'App notifications',
      route: '/settings/notifications',
    },
    {
      title: 'Settings',
      icon: <Settings size={24} color="#64748b" />,
      subtitle: 'App preferences',
      route: '/settings',
    },
    {
      title: 'Help & Support',
      icon: <HelpCircle size={24} color="#8b5cf6" />,
      subtitle: 'FAQ & contact',
      route: '/help',
    },
    {
      title: 'Privacy & Security',
      icon: <Shield size={24} color="#10b981" />,
      subtitle: 'Data protection',
      route: '/privacy',
    },
  ];

  return (
    <ScreenWrapper>
      <ScrollView className="flex-1 bg-dark-900">
        <View className="px-6 pt-12 pb-8">
          <Text className="text-2xl font-bold text-white mb-6">My Profile</Text>
          {/* Profile Header */}
          <Card className="mb-10">
            <View className="flex-row items-center">
              <View className="bg-primary-500/20 p-4 rounded-full mr-4">
                <User size={32} color="#8b5cf6" />
              </View>
              <View className="flex-1">
                <Text className="text-xl font-bold text-white">
                  {user?.name || 'Guest User'}
                </Text>
                <Text className="text-gray-400">
                  {user?.email || 'Sign in to access all features'}
                </Text>
              </View>
              {!user && (
                <Link href="/(auth)/LoginScreen" asChild>
                  <Button title="Sign In" size="sm" />
                </Link>
              )}
            </View>

            {user && (
              <View className="flex-row justify-between mt-6 pt-6 border-t border-dark-600">
                <View className="items-center">
                  <Text className="text-2xl font-bold text-white">{items.length}</Text>
                  <Text className="text-gray-400 text-sm">Cart Items</Text>
                </View>
                <View className="items-center">
                  <Text className="text-2xl font-bold text-white">12</Text>
                  <Text className="text-gray-400 text-sm">Orders</Text>
                </View>
                <View className="items-center">
                  <Text className="text-2xl font-bold text-white">4.8</Text>
                  <Text className="text-gray-400 text-sm">Rating</Text>
                </View>
              </View>
            )}
          </Card>

          {/* Menu Items */}
          <View className="space-y-4 mb-8">
            {menuItems.map((item, index) => (
              <Link key={index} href={item.route as any} asChild>
                <TouchableOpacity className="bg-dark-800 rounded-xl mb-4 p-4 flex-row items-center">
                  <View className="mr-4">{item.icon}</View>
                  <View className="flex-1">
                    <Text className="text-white font-bold">{item.title}</Text>
                    <Text className="text-gray-400 text-sm">{item.subtitle}</Text>
                  </View>
                  <Text className="text-gray-400">›</Text>
                </TouchableOpacity>
              </Link>
            ))}
          </View>

          {/* Actions */}
          {user ? (
            <View className="gap-6">
              <Button
                title="Logout"
                variant="danger"
                leftIcon={<LogOut size={20} color="#ffffff" />}
                onPress={handleLogout}
                loading={loading}
                className='bg-green-600'
              />
              <Button
                title="Delete Account"
                variant="outline"
                className="border-danger bg-red-500"
                titleClassName="text-danger"
              />
            </View>
          ) : (
            <View className="space-y-4">
              <Link href="/(auth)/RegisterScreen" asChild>
                <Button title="Create Account" size="lg" />
              </Link>
              <Text className="text-gray-400 text-center text-sm">
                By signing up, you agree to our Terms and Privacy Policy
              </Text>
            </View>
          )}

          {/* App Info */}
          <View className="mt-12 pt-6 border-t border-dark-700">
            <Text className="text-gray-400 text-center text-sm">
              Picart v1.0.0 • React Native • Expo
            </Text>
            <Text className="text-gray-500 text-center text-xs mt-2">
              © 2024 Picart Marketplace. All rights reserved.
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}