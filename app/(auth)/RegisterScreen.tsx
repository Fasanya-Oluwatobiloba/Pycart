import { useState } from 'react';
import { View, Text, ScrollView, Alert } from 'react-native';
import { Link, router } from 'expo-router';
import { Mail, Lock, User, Eye, EyeOff } from 'lucide-react-native';
import { useAuth } from '@/lib/providers/AuthProvider';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ScreenWrapper } from '@/components/layout/ScreenWrapper';

export default function RegisterScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();

  const handleRegister = async () => {
    if (!name || !email || !password || !confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      await register(name, email, password);
      Alert.alert('Success', 'Account created successfully!', [
        { text: 'OK', onPress: () => router.replace('/(tabs)') }
      ]);
    } catch (error) {
      Alert.alert('Registration Failed', error instanceof Error ? error.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenWrapper>
      <ScrollView className="flex-1 bg-dark-900">
        <View className="px-6 pt-12 pb-8">
          <Text className="text-3xl font-bold text-white mb-2">Create Account</Text>
          <Text className="text-gray-400 mb-8">Join our community of shoppers</Text>

          <View className="space-y-4 mb-6">
            <Input
              placeholder="Full Name"
              value={name}
              onChangeText={setName}
              leftIcon={<User size={20} color="#64748b" />}
            />
            
            <Input
              placeholder="Email Address"
              value={email}
              onChangeText={setEmail}
              leftIcon={<Mail size={20} color="#64748b" />}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            
            <Input
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              leftIcon={<Lock size={20} color="#64748b" />}
              rightIcon={
                <Button
                  variant="ghost"
                  size="sm"
                  onPress={() => setShowPassword(!showPassword)} title={''}                >
                  {showPassword ? 
                    <EyeOff size={20} color="#64748b" /> : 
                    <Eye size={20} color="#64748b" />
                  }
                </Button>
              }
              secureTextEntry={!showPassword}
            />
            
            <Input
              placeholder="Confirm Password"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              leftIcon={<Lock size={20} color="#64748b" />}
              secureTextEntry={!showPassword}
            />
          </View>

          <Button
            title="Create Account"
            onPress={handleRegister}
            loading={loading}
            size="lg"
            className="mb-6"
          />

          <View className="flex-row justify-center items-center">
            <Text className="text-gray-400">Already have an account? </Text>
            <Link href="/(auth)/LoginScreen" asChild>
              <Button variant="ghost" title="Sign In" className="p-0" />
            </Link>
          </View>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}