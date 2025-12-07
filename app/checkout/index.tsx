import { useState } from 'react';
import { View, Text, ScrollView, Alert } from 'react-native';
import { router } from 'expo-router';
import { CreditCard, MapPin, Package } from 'lucide-react-native';
import { useCart } from '@/lib/providers/CartProvider';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { CartSummary } from '@/components/cart/CartSummary';
import { ScreenWrapper } from '@/components/layout/ScreenWrapper';

export default function CheckoutScreen() {
    const { items, subtotal, shipping, tax, total, clearCart } = useCart();
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        zipCode: '',
        cardNumber: '',
        cardExpiry: '',
        cardCvc: '',
    });

    const handleCheckout = async () => {
        // Validation
        const requiredFields = ['firstName', 'lastName', 'email', 'address', 'city', 'zipCode', 'cardNumber', 'cardExpiry', 'cardCvc'];
        const missingFields = requiredFields.filter(field => !form[field as keyof typeof form]);

        if (missingFields.length > 0) {
            Alert.alert('Missing Information', 'Please fill in all required fields');
            return;
        }

        if (items.length === 0) {
            Alert.alert('Empty Cart', 'Your cart is empty');
            return;
        }

        setLoading(true);

        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            clearCart();

            // Show success alert
            Alert.alert(
                'Order Placed Successfully!',
                'Your order has been confirmed. You will receive a confirmation email shortly.',
                [
                    {
                        text: 'View Orders',
                        onPress: () => router.push('/orders/')
                    },
                    {
                        text: 'Continue Shopping',
                        onPress: () => router.push('/(tabs)'),
                        style: 'default'
                    }
                ]
            );
        }, 2000);
    };

    const updateForm = (field: keyof typeof form, value: string) => {
        setForm(prev => ({ ...prev, [field]: value }));
    };

    if (items.length === 0) {
        return (
            <ScreenWrapper>
                <View className="flex-1 items-center justify-center p-6">
                    <View className="bg-dark-800 p-8 rounded-full mb-6">
                        <Package size={64} color="#475569" />
                    </View>
                    <Text className="text-2xl font-bold text-white mb-2">Cart Empty</Text>
                    <Text className="text-gray-400 text-center mb-8">
                        Add items to your cart before checkout
                    </Text>
                    <Button title="Continue Shopping" onPress={() => router.back()} />
                </View>
            </ScreenWrapper>
        );
    }

    return (
        <ScreenWrapper>
            <ScrollView className="flex-1 bg-dark-900">
                <View className="px-6 pt-12 pb-8">
                    <Text className="text-2xl font-bold text-white mb-6">Checkout</Text>

                    {/* Shipping Address */}
                    <Card className="mb-6">
                        <View className="flex-row items-center mb-4">
                            <View className="bg-primary-500/20 p-2 rounded-lg mr-3">
                                <MapPin size={20} color="#8b5cf6" />
                            </View>
                            <Text className="text-lg font-bold text-white">Shipping Address</Text>
                        </View>

                        <View className="gap-4">
                            <View className="flex-row gap-4">
                                <Input
                                    placeholder="First Name"
                                    value={form.firstName}
                                    onChangeText={(value: string) => updateForm('firstName', value)}
                                />
                                <Input
                                    placeholder="Last Name"
                                    value={form.lastName}
                                    onChangeText={(value: string) => updateForm('lastName', value)}
                                />
                            </View>

                            <Input
                                placeholder="Email Address"
                                value={form.email}
                                onChangeText={(value: string) => updateForm('email', value)}
                                keyboardType="email-address"
                                autoCapitalize="none"
                            />

                            <Input
                                placeholder="Phone Number"
                                value={form.phone}
                                onChangeText={(value: string) => updateForm('phone', value)}
                                keyboardType="phone-pad"
                            />

                            <Input
                                placeholder="Street Address"
                                value={form.address}
                                onChangeText={(value: string) => updateForm('address', value)}
                            />

                            <View className="flex-row gap-4">
                                <Input
                                    placeholder="City"
                                    value={form.city}
                                    onChangeText={(value: string) => updateForm('city', value)}
                                />
                                <Input
                                    placeholder="ZIP Code"
                                    value={form.zipCode}
                                    onChangeText={(value: string) => updateForm('zipCode', value)}
                                />
                            </View>
                        </View>
                    </Card>

                    {/* Payment Method */}
                    <Card className="mb-6">
                        <View className="flex-row items-center mb-4">
                            <View className="bg-primary-500/20 p-2 rounded-lg mr-3">
                                <CreditCard size={20} color="#8b5cf6" />
                            </View>
                            <Text className="text-lg font-bold text-white">Payment Method</Text>
                        </View>

                        <View className="space-y-3">
                            <Input
                                placeholder="Card Number"
                                value={form.cardNumber}
                                onChangeText={(value: string) => updateForm('cardNumber', value)}
                                keyboardType="numeric"
                                maxLength={16}
                            />

                            <View className="flex-row gap-4">
                                <Input
                                    placeholder="MM/YY"
                                    value={form.cardExpiry}
                                    onChangeText={(value: string) => updateForm('cardExpiry', value)}
                                    maxLength={5}
                                />
                                <Input
                                    placeholder="CVC"
                                    value={form.cardCvc}
                                    onChangeText={(value: string) => updateForm('cardCvc', value)}
                                    maxLength={3}
                                    secureTextEntry
                                />
                            </View>
                        </View>
                    </Card>

                    {/* Order Summary */}
                    <Card className="mb-6">
                        <Text className="text-lg font-bold text-white mb-4">Order Summary</Text>
                        <CartSummary
                            subtotal={subtotal}
                            shipping={shipping}
                            tax={tax}
                            total={total}
                        />
                    </Card>

                    {/* Terms */}
                    <View className="mb-8">
                        <Text className="text-gray-400 text-sm text-center">
                            By completing your purchase, you agree to our Terms of Service and Privacy Policy.
                            Your payment is secured with 256-bit SSL encryption.
                        </Text>
                    </View>

                    {/* Complete Order Button */}
                    <Button
                        title={`Complete Order • $${total.toFixed(2)}`}
                        onPress={handleCheckout}
                        loading={loading}
                        size="lg"
                    />
                </View>
            </ScrollView>
        </ScreenWrapper>
    );
}