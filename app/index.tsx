import { View, Text, ScrollView } from 'react-native';
import { Link } from 'expo-router';
import { ShoppingBag, Shield, Truck, Sparkles } from 'lucide-react-native';
import { Button } from '@/components/ui/Button';

export default function OnboardingScreen() {
  return (
    <ScrollView className="flex-1 bg-dark-900">
      {/* Hero Section */}
      <View className="pt-20 px-6 pb-10">
        <View className="flex-row items-center mb-8">
          <ShoppingBag size={36} color="#8b5cf6" />
          <Text className="text-4xl font-bold text-white ml-3">Picart</Text>
        </View>
        
        <Text className="text-5xl font-bold text-white leading-tight mb-4">
          Shop Premium.{'\n'}
          <Text className="text-primary-500">Experience Luxury.</Text>
        </Text>
        
        <Text className="text-gray-400 text-lg mb-10">
          Discover curated products with premium quality, fast delivery, and exceptional service.
          Your satisfaction is our priority.
        </Text>
        
        <View className='gap-8'>
          <Link href="/(tabs)" asChild>
            <Button title="Start Shopping" size="lg" />
          </Link>
          
          <Link href="/(auth)/LoginScreen" asChild>
            <Button title="Sign In" variant="outline" size="lg" />
          </Link>
        </View>
      </View>

      {/* Features */}
      <View className="px-6 py-12 bg-dark-800">
        <Text className="text-2xl font-bold text-white mb-8 text-center">Why Choose Us?</Text>
        
        <View className="">
          <View className="flex-row items-start mb-6">
            <View className="bg-primary-500/20 p-3 rounded-lg mr-4">
              <Sparkles size={24} color="#8b5cf6" />
            </View>
            <View className="flex-1">
              <Text className="text-white font-bold text-lg mb-1">Premium Quality</Text>
              <Text className="text-gray-400">Curated selection of high-quality products</Text>
            </View>
          </View>
          
          <View className="flex-row items-start mb-6">
            <View className="bg-primary-500/20 p-3 rounded-lg mr-4">
              <Shield size={24} color="#8b5cf6" />
            </View>
            <View className="flex-1">
              <Text className="text-white font-bold text-lg mb-1">Secure Shopping</Text>
              <Text className="text-gray-400">Your data is protected with encryption</Text>
            </View>
          </View>
          
          <View className="flex-row items-start">
            <View className="bg-primary-500/20 p-3 rounded-lg mr-4">
              <Truck size={24} color="#8b5cf6" />
            </View>
            <View className="flex-1">
              <Text className="text-white font-bold text-lg mb-1">Fast Delivery</Text>
              <Text className="text-gray-400">2-3 day shipping on all orders</Text>
            </View>
          </View>
        </View>
      </View>

      {/* CTA */}
      <View className="px-6 py-12">
        <View className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-8">
          <Text className="text-white text-2xl font-bold mb-3">Ready to Shop?</Text>
          <Text className="text-primary-100 mb-6">Join thousands of satisfied customers</Text>
          <Link href="/(auth)/RegisterScreen" asChild>
            <Button title="Create Account" variant="secondary" size="lg" />
          </Link>
        </View>
      </View>
    </ScrollView>
  );
}