import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Dimensions,
  FlatList,
  StyleSheet, // ✅ Import StyleSheet
} from 'react-native';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Button } from '@/components/ui/Button';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const banners = [
  {
    id: '1',
    title: 'Summer Sale',
    subtitle: 'Up to 50% Off',
    description: 'Premium products at unbeatable prices',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da',
    ctaText: 'Shop Now',
  },
  {
    id: '2',
    title: 'New Arrivals',
    subtitle: 'Latest Collection',
    description: 'Discover trending products of the season',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8',
    ctaText: 'Explore',
  },
  {
    id: '3',
    title: 'Free Shipping',
    subtitle: 'On All Orders',
    description: 'No minimum purchase required',
    image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc',
    ctaText: 'Learn More',
  },
];

interface HeroBannerProps {
  autoPlay?: boolean;
  autoPlayInterval?: number;
  showIndicators?: boolean;
  showNavigation?: boolean;
  height?: number;
  onBannerPress?: (banner: any) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  autoPlay = true,
  autoPlayInterval = 5000,
  showIndicators = true,
  showNavigation = true,
  height = 220,
  onBannerPress,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const ITEM_WIDTH = SCREEN_WIDTH - 32;

  // Auto play effect
  useEffect(() => {
    if (!autoPlay || banners.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev === banners.length - 1 ? 0 : prev + 1));
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [autoPlay, autoPlayInterval]);

  // Scroll to current index
  useEffect(() => {
    flatListRef.current?.scrollToIndex({
      index: currentIndex,
      animated: true,
    });
  }, [currentIndex]);

  const handleScroll = (event: any) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / ITEM_WIDTH);
    if (index !== currentIndex) setCurrentIndex(index);
  };

  const goNext = () => {
    setCurrentIndex((prev) => (prev === banners.length - 1 ? 0 : prev + 1));
  };

  const goPrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? banners.length - 1 : prev - 1));
  };

  const renderBanner = ({ item }: { item: any }) => (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={() => onBannerPress?.(item)}
      className="mx-2 rounded-xl overflow-hidden"
      style={{ width: ITEM_WIDTH, height }}
    >
      <Image
        source={{ uri: item.image }}
        resizeMode="cover"
        className="absolute w-full h-full"
      />

      {/* Gradient overlay */}
      <LinearGradient
        colors={['rgba(0,0,0,0.7)', 'rgba(0,0,0,0.2)']}
        style={StyleSheet.absoluteFill}
      />

      <View className="flex-1 p-6 justify-center">
        <Text className="text-white text-3xl font-bold mb-1">{item.title}</Text>
        <Text className="text-white text-xl font-semibold mb-2">{item.subtitle}</Text>
        <Text className="text-white/90 text-base mb-4">{item.description}</Text>

        <Button
          title={item.ctaText}
          variant="secondary"
          size="md"
          className="self-start bg-white/20 backdrop-blur-md px-4 py-2 rounded-lg"
        />
      </View>
    </TouchableOpacity>
  );

  return (
    <View className="relative mt-2">
      <FlatList
        ref={flatListRef}
        data={banners}
        renderItem={renderBanner}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled={false}
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        snapToInterval={ITEM_WIDTH}
        decelerationRate="fast"
      />

      {/* Navigation arrows */}
      {showNavigation && banners.length > 1 && (
        <>
          <TouchableOpacity
            onPress={goPrev}
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 p-2 rounded-full"
          >
            <ChevronLeft size={24} color="white" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={goNext}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 p-2 rounded-full"
          >
            <ChevronRight size={24} color="white" />
          </TouchableOpacity>
        </>
      )}

      {/* Indicators */}
      {showIndicators && (
        <View className="flex-row justify-center mt-3">
          {banners.map((_, i) => (
            <View
              key={i}
              className={`h-2 rounded-full mx-1 ${i === currentIndex ? 'bg-violet-500 w-6' : 'bg-gray-500 w-2'}`}
            />
          ))}
        </View>
      )}
    </View>
  );
};
