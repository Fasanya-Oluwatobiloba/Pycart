import { useState } from 'react';
import { View, Text, ScrollView, Alert } from 'react-native';
import { Link, router } from 'expo-router';
import { Mail, ArrowLeft } from 'lucide-react-native';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ScreenWrapper } from '@/components/layout/ScreenWrapper';

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleResetPassword = async () => {
    if (!email) {
      Alert.alert('Error', 'Please enter your email address');
      return;
    }

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      Alert.alert(
        'Check Your Email',
        'If an account exists with this email, you will receive a password reset link.',
        [{ text: 'OK', onPress: () => router.back() }]
      );
    }, 1500);
  };

  return (
    <ScreenWrapper>
      <ScrollView className="flex-1 bg-dark-900">
        <View className="px-6 pt-16 pb-8">
          <Button
            variant="ghost"
            title="Back"
            leftIcon={<ArrowLeft size={20} color="#64748b" />}
            onPress={() => router.back()}
            className="mb-8 self-start"
          />

          <View className="items-center mb-8">
            <View className="bg-primary-500/20 p-4 rounded-full mb-4">
              <Mail size={32} color="#8b5cf6" />
            </View>
            <Text className="text-2xl font-bold text-white mb-2">Forgot Password?</Text>
            <Text className="text-gray-400 text-center">
              Enter your email address and we'll send you a link to reset your password
            </Text>
          </View>

          <View className="mb-6">
            <Input
              placeholder="Email Address"
              value={email}
              onChangeText={setEmail}
              leftIcon={<Mail size={20} color="#64748b" />}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <Button
            title="Send Reset Link"
            onPress={handleResetPassword}
            loading={loading}
            size="lg"
            className="mb-6"
          />

          <View className="flex-row justify-center items-center">
            <Text className="text-gray-400">Remember your password? </Text>
            <Link href="/(auth)/LoginScreen" asChild>
              <Button variant="ghost" title="Sign In" className="p-0" />
            </Link>
          </View>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}