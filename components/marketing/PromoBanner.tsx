import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { ArrowRight, Tag, Clock, Truck } from 'lucide-react-native';
import { Button } from '@/components/ui/Button';

interface PromoBannerProps {
  title: string;
  subtitle?: string;
  description?: string;
  imageUrl?: string;
  backgroundColor?: string;
  textColor?: string;
  ctaText?: string;
  icon?: 'tag' | 'clock' | 'truck' | 'none';
  timer?: {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  };
  onPress?: () => void;
  variant?: 'default' | 'minimal' | 'expanded';
}

export const PromoBanner: React.FC<PromoBannerProps> = ({
  title,
  subtitle,
  description,
  imageUrl,
  backgroundColor = '#8b5cf6',
  textColor = '#ffffff',
  ctaText = 'Shop Now',
  icon = 'tag',
  timer,
  onPress,
  variant = 'default',
}) => {
  const renderIcon = () => {
    switch (icon) {
      case 'tag':
        return <Tag size={24} color={textColor} />;
      case 'clock':
        return <Clock size={24} color={textColor} />;
      case 'truck':
        return <Truck size={24} color={textColor} />;
      default:
        return null;
    }
  };

  const renderTimer = () => {
    if (!timer) return null;

    return (
      <View className="flex-row space-x-2 mt-4">
        <View className="items-center">
          <View className="bg-black/20 px-3 py-2 rounded-lg">
            <Text className="text-white font-bold text-lg">
              {timer.days.toString().padStart(2, '0')}
            </Text>
          </View>
          <Text className="text-white/80 text-xs mt-1">Days</Text>
        </View>
        
        <Text className="text-white text-lg font-bold mt-2">:</Text>
        
        <View className="items-center">
          <View className="bg-black/20 px-3 py-2 rounded-lg">
            <Text className="text-white font-bold text-lg">
              {timer.hours.toString().padStart(2, '0')}
            </Text>
          </View>
          <Text className="text-white/80 text-xs mt-1">Hours</Text>
        </View>
        
        <Text className="text-white text-lg font-bold mt-2">:</Text>
        
        <View className="items-center">
          <View className="bg-black/20 px-3 py-2 rounded-lg">
            <Text className="text-white font-bold text-lg">
              {timer.minutes.toString().padStart(2, '0')}
            </Text>
          </View>
          <Text className="text-white/80 text-xs mt-1">Mins</Text>
        </View>
        
        <Text className="text-white text-lg font-bold mt-2">:</Text>
        
        <View className="items-center">
          <View className="bg-black/20 px-3 py-2 rounded-lg">
            <Text className="text-white font-bold text-lg">
              {timer.seconds.toString().padStart(2, '0')}
            </Text>
          </View>
          <Text className="text-white/80 text-xs mt-1">Secs</Text>
        </View>
      </View>
    );
  };

  if (variant === 'minimal') {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.8}
        className="rounded-xl overflow-hidden"
        style={{ backgroundColor }}
      >
        <View className="p-4 flex-row items-center justify-between">
          <View className="flex-row items-center">
            {icon !== 'none' && (
              <View className="mr-3">{renderIcon()}</View>
            )}
            <Text className="text-white font-bold text-lg">
              {title}
            </Text>
          </View>
          <ArrowRight size={20} color={textColor} />
        </View>
      </TouchableOpacity>
    );
  }

  if (variant === 'expanded') {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.8}
        className="rounded-xl overflow-hidden"
      >
        <View
          className="p-6"
          style={{ backgroundColor }}
        >
          <View className="flex-row items-start">
            {icon !== 'none' && (
              <View className="mr-4">{renderIcon()}</View>
            )}
            <View className="flex-1">
              {subtitle && (
                <Text className="text-white/80 text-sm mb-1">
                  {subtitle}
                </Text>
              )}
              <Text className="text-white font-bold text-2xl mb-2">
                {title}
              </Text>
              {description && (
                <Text className="text-white/90 text-base mb-4">
                  {description}
                </Text>
              )}
              
              {renderTimer()}
              
              <Button
                title={ctaText}
                variant="secondary"
                size="lg"
                className="mt-6"
                titleClassName="text-white"
              />
            </View>
            
            {imageUrl && (
              <Image
                source={{ uri: imageUrl }}
                className="w-32 h-32 rounded-lg ml-4"
                resizeMode="cover"
              />
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  // Default variant
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      className="rounded-xl overflow-hidden"
    >
      <View
        className="p-6"
        style={{ backgroundColor }}
      >
        <View className="flex-row items-center mb-4">
          {icon !== 'none' && (
            <View className="mr-3">{renderIcon()}</View>
          )}
          <View className="flex-1">
            <Text className="text-white font-bold text-xl">
              {title}
            </Text>
            {subtitle && (
              <Text className="text-white/80 text-sm">
                {subtitle}
              </Text>
            )}
          </View>
          <ArrowRight size={20} color={textColor} />
        </View>
        
        {description && (
          <Text className="text-white/90 text-sm mb-4">
            {description}
          </Text>
        )}
        
        {renderTimer()}
      </View>
    </TouchableOpacity>
  );
};