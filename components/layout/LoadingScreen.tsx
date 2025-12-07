import React from 'react';
import { View, Text, ActivityIndicator, Image } from 'react-native';
import { Skeleton } from '@/components/ui/Skeleton';

interface LoadingScreenProps {
  type?: 'spinner' | 'skeleton' | 'custom';
  title?: string;
  subtitle?: string;
  fullScreen?: boolean;
  backgroundColor?: string;
  spinnerColor?: string;
  spinnerSize?: 'small' | 'large';
  skeletonCount?: number;
  skeletonVariant?: 'text' | 'circular' | 'rectangular' | 'rounded';
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  type = 'spinner',
  title = 'Loading...',
  subtitle,
  fullScreen = true,
  backgroundColor = '#0f172a',
  spinnerColor = '#8b5cf6',
  spinnerSize = 'large',
  skeletonCount = 5,
  skeletonVariant = 'rounded',
}) => {
  if (type === 'skeleton') {
    return (
      <View className="flex-1 p-4" style={{ backgroundColor }}>
        <View className="space-y-4">
          {/* Header Skeleton */}
          <View className="flex-row items-center space-x-4 mb-6">
            <Skeleton variant="circular" width={50} height={50} animation="wave" />
            <View className="flex-1 space-y-2">
              <Skeleton variant="text" width="70%" height={20} animation="wave" />
              <Skeleton variant="text" width="40%" height={16} animation="wave" />
            </View>
          </View>

          {/* Content Skeletons */}
          {Array.from({ length: skeletonCount }).map((_, index) => (
            <View key={index} className="space-y-3">
              <Skeleton
                variant={skeletonVariant}
                width="100%"
                height={150}
                animation="wave"
              />
              <View className="space-y-2">
                <Skeleton variant="text" width="80%" height={20} animation="wave" />
                <Skeleton variant="text" width="60%" height={16} animation="wave" />
                <View className="flex-row space-x-2">
                  <Skeleton variant="text" width={60} height={30} animation="wave" />
                  <Skeleton variant="text" width={80} height={30} animation="wave" />
                </View>
              </View>
            </View>
          ))}
        </View>
      </View>
    );
  }

  if (type === 'custom') {
    return (
      <View
        className={`${fullScreen ? 'flex-1' : ''} items-center justify-center p-8`}
        style={{ backgroundColor }}
      >
        <View className="items-center">
          <Image
            source={require('@/assets/images/logo.png')}
            className="w-32 h-32 mb-8"
            resizeMode="contain"
          />
          <ActivityIndicator size="large" color={spinnerColor} />
          <Text className="text-white text-xl font-bold mt-6 mb-2">
            {title}
          </Text>
          {subtitle && (
            <Text className="text-gray-400 text-center">
              {subtitle}
            </Text>
          )}
        </View>
      </View>
    );
  }

  // Default spinner
  return (
    <View
      className={`${fullScreen ? 'flex-1' : ''} items-center justify-center`}
      style={{ backgroundColor }}
    >
      <View className="items-center">
        <ActivityIndicator size={spinnerSize} color={spinnerColor} />
        <Text className="text-white text-lg font-medium mt-4">
          {title}
        </Text>
        {subtitle && (
          <Text className="text-gray-400 mt-2">
            {subtitle}
          </Text>
        )}
      </View>
    </View>
  );
};