import { useState } from 'react';
import { View, Text, ScrollView, Alert } from 'react-native';
import { Link, router } from 'expo-router';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react-native';
import { useAuth } from '@/lib/providers/AuthProvider';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      // Make sure login exists before calling it
      if (login) {
        await login(email, password);
        router.replace('/(tabs)');
      } else {
        Alert.alert('Error', 'Authentication service is not available');
      }
    } catch (error: any) {
      Alert.alert('Login Failed', error?.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView className="flex-1 bg-dark-900">
      <View className="px-6 pt-24 pb-8">
        <Text className="text-3xl font-bold text-white mb-2">Welcome Back</Text>
        <Text className="text-gray-400 mb-8">Sign in to continue shopping</Text>

        <View className="space-y-4 mb-6">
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
                onPress={() => setShowPassword(!showPassword)}
                title=""
              >
                {showPassword ? 
                  <EyeOff size={20} color="#cbd5e1" /> : 
                  <Eye size={20} color="#cbd5e1" />
                }
              </Button>
            }
            secureTextEntry={!showPassword}
          />
        </View>

        <Link href="/(auth)/ForgotPasswordScreen" asChild>
          <Button
            variant="ghost"
            title="Forgot Password?"
            className="self-end mb-8"
          />
        </Link>

        <Button
          title="Sign In"
          onPress={handleLogin}
          loading={loading}
          size="lg"
          className="mb-6"
        />

        <View className="flex-row justify-center items-center my-6">
          <View className="flex-1 h-px bg-dark-600" />
          <Text className="text-gray-400 mx-4">OR</Text>
          <View className="flex-1 h-px bg-dark-600" />
        </View>

        <View className="flex-row justify-center items-center mb-8">
          <Text className="text-gray-400">Don't have an account? </Text>
          <Link href="/(auth)/RegisterScreen" asChild>
            <Button variant="ghost" title="Sign Up" className="p-0" />
          </Link>
        </View>
      </View>
    </ScrollView>
  );
}