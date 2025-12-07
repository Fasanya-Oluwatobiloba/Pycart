import { Stack } from 'expo-router';

export default function ProductLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: '#0f172a' },
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen 
        name="[id]" 
        options={{ 
          title: 'Product Details',
        }} 
      />
      <Stack.Screen 
        name="category" 
        options={{ 
          title: 'Categories',
        }} 
      />
    </Stack>
  );
}