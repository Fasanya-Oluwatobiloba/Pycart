import { View, Text, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Package, Truck, CheckCircle, CreditCard } from 'lucide-react-native';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ScreenWrapper } from '@/components/layout/ScreenWrapper';

export default function OrderDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  
  // Mock order data
  const order = {
    id: id || 'ORD-123456',
    date: '2024-01-15',
    status: 'Delivered',
    total: 299.99,
    items: [
      { id: '1', name: 'Wireless Headphones', price: 299.99, quantity: 1, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e' },
    ],
    shipping: {
      address: '123 Main St, New York, NY 10001',
      carrier: 'UPS',
      trackingNumber: '1Z999AA1234567890',
      estimatedDelivery: '2024-01-20',
    },
    payment: {
      method: 'Visa **** 1234',
      status: 'Paid',
    },
  };

  const statusSteps = [
    { label: 'Order Placed', icon: Package, active: true },
    { label: 'Processing', icon: Package, active: true },
    { label: 'Shipped', icon: Truck, active: true },
    { label: 'Delivered', icon: CheckCircle, active: true },
  ];

  return (
    <ScreenWrapper>
      <ScrollView className="flex-1 bg-dark-900">
        <View className="px-6 pt-12 pb-8">
          {/* Order Header */}
          <View className="mb-6">
            <Text className="text-2xl font-bold text-white">Order {order.id}</Text>
            <Text className="text-gray-400">Placed on {order.date}</Text>
          </View>

          {/* Status */}
          <Card className="mb-6">
            <View className="flex-row justify-between items-center mb-4">
              <View>
                <Text className="text-lg font-bold text-white">Status: {order.status}</Text>
                <Text className="text-success">Delivered on {order.shipping.estimatedDelivery}</Text>
              </View>
              <View className="bg-success/20 px-3 py-1 rounded-full">
                <Text className="text-success font-bold">{order.status}</Text>
              </View>
            </View>
            
            {/* Status Steps */}
            <View className="flex-row justify-between mt-4">
              {statusSteps.map((step, index) => (
                <View key={index} className="items-center">
                  <View className={`p-2 rounded-full mb-2 ${
                    step.active ? 'bg-primary-500/20' : 'bg-dark-700'
                  }`}>
                    <step.icon size={20} color={step.active ? '#8b5cf6' : '#475569'} />
                  </View>
                  <Text className={`text-xs ${step.active ? 'text-white' : 'text-gray-500'}`}>
                    {step.label}
                  </Text>
                </View>
              ))}
            </View>
          </Card>

          {/* Order Items */}
          <Card className="mb-6">
            <Text className="text-lg font-bold text-white mb-4">Order Items</Text>
            {order.items.map((item) => (
              <View key={item.id} className="flex-row items-center py-3 border-b border-dark-700 last:border-0">
                <View className="w-16 h-16 bg-dark-700 rounded-lg mr-4" />
                <View className="flex-1">
                  <Text className="text-white font-bold">{item.name}</Text>
                  <Text className="text-gray-400">Qty: {item.quantity}</Text>
                </View>
                <Text className="text-white font-bold">${item.price.toFixed(2)}</Text>
              </View>
            ))}
          </Card>

          {/* Shipping Info */}
          <Card className="mb-6">
            <Text className="text-lg font-bold text-white mb-4">Shipping Information</Text>
            <View className="space-y-3">
              <View className="flex-row justify-between">
                <Text className="text-gray-400">Address</Text>
                <Text className="text-white text-right">{order.shipping.address}</Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-gray-400">Carrier</Text>
                <Text className="text-white">{order.shipping.carrier}</Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-gray-400">Tracking Number</Text>
                <Text className="text-primary-400">{order.shipping.trackingNumber}</Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-gray-400">Estimated Delivery</Text>
                <Text className="text-white">{order.shipping.estimatedDelivery}</Text>
              </View>
            </View>
          </Card>

          {/* Payment Info */}
          <Card className="mb-6">
            <View className="flex-row items-center mb-4">
              <CreditCard size={20} color="#64748b" className="mr-2" />
              <Text className="text-lg font-bold text-white">Payment Information</Text>
            </View>
            <View className="space-y-3">
              <View className="flex-row justify-between">
                <Text className="text-gray-400">Method</Text>
                <Text className="text-white">{order.payment.method}</Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-gray-400">Status</Text>
                <Text className="text-success">{order.payment.status}</Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-gray-400">Total Amount</Text>
                <Text className="text-white font-bold text-lg">${order.total.toFixed(2)}</Text>
              </View>
            </View>
          </Card>

          {/* Actions */}
          <View className="space-y-3">
            <Button title="Track Package" variant="outline" />
            <Button title="Download Invoice" variant="outline" />
            <Button title="Reorder Items" />
          </View>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}