import React, { useState, useRef } from 'react';
import {
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Modal,
} from 'react-native';
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface ProductImageGalleryProps {
  images: string[];
  selectedIndex?: number;
  onSelect?: (index: number) => void;
  showThumbnails?: boolean;
  showZoom?: boolean;
  height?: number;
}

export const ProductImageGallery: React.FC<ProductImageGalleryProps> = ({
  images,
  selectedIndex = 0,
  onSelect,
  showThumbnails = true,
  showZoom = true,
  height = 320,
}) => {
  const [currentIndex, setCurrentIndex] = useState(selectedIndex);
  const [zoomVisible, setZoomVisible] = useState(false);
  const [zoomIndex, setZoomIndex] = useState(0);
  
  const scrollViewRef = useRef<ScrollView>(null);

  const handleThumbnailPress = (index: number) => {
    setCurrentIndex(index);
    onSelect?.(index);
    
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({
        x: index * SCREEN_WIDTH,
        animated: true,
      });
    }
  };

  const handleScroll = (event: any) => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const newIndex = Math.round(contentOffsetX / SCREEN_WIDTH);
    
    if (newIndex !== currentIndex) {
      setCurrentIndex(newIndex);
      onSelect?.(newIndex);
    }
  };

  const openZoom = (index: number) => {
    setZoomIndex(index);
    setZoomVisible(true);
  };

  const closeZoom = () => {
    setZoomVisible(false);
  };

  const navigateZoom = (direction: 'prev' | 'next') => {
    let newIndex = zoomIndex;
    
    if (direction === 'prev') {
      newIndex = zoomIndex > 0 ? zoomIndex - 1 : images.length - 1;
    } else {
      newIndex = zoomIndex < images.length - 1 ? zoomIndex + 1 : 0;
    }
    
    setZoomIndex(newIndex);
  };

  return (
    <>
      {/* Main Gallery */}
      <View className="relative bg-dark-900">
        {/* Main Image Carousel */}
        <ScrollView
          ref={scrollViewRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          style={{ height }}
        >
          {images.map((image, index) => (
            <TouchableOpacity
              key={index}
              activeOpacity={showZoom ? 0.9 : 1}
              onPress={() => showZoom && openZoom(index)}
              style={{ width: SCREEN_WIDTH }}
            >
              <Image
                source={{ uri: image }}
                className="w-full h-full"
                resizeMode="cover"
              />
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Image Counter */}
        {images.length > 1 && (
          <View className="absolute bottom-4 right-4 bg-black/50 rounded-full px-3 py-1">
            <Text className="text-white text-sm">
              {currentIndex + 1} / {images.length}
            </Text>
          </View>
        )}

        {/* Zoom Button */}
        {showZoom && (
          <TouchableOpacity
            className="absolute top-4 right-4 bg-black/50 p-2 rounded-full"
            onPress={() => openZoom(currentIndex)}
          >
            <ZoomIn size={20} color="#ffffff" />
          </TouchableOpacity>
        )}

        {/* Thumbnails */}
        {showThumbnails && images.length > 1 && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="px-4 py-3 border-t border-dark-700"
          >
            {images.map((image, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => handleThumbnailPress(index)}
                className={`
                  mr-3 rounded-lg overflow-hidden border-2
                  ${currentIndex === index ? 'border-primary-500' : 'border-transparent'}
                `}
                activeOpacity={0.7}
              >
                <Image
                  source={{ uri: image }}
                  className="w-16 h-16"
                  resizeMode="cover"
                />
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}
      </View>

      {/* Zoom Modal */}
      <Modal
        visible={zoomVisible}
        transparent
        statusBarTranslucent
        animationType="fade"
        onRequestClose={closeZoom}
      >
        <View className="flex-1 bg-black">
          {/* Close Button */}
          <TouchableOpacity
            className="absolute top-12 right-6 z-50 bg-black/50 p-2 rounded-full"
            onPress={closeZoom}
          >
            <X size={24} color="#ffffff" />
          </TouchableOpacity>

          {/* Navigation Buttons */}
          {images.length > 1 && (
            <>
              <TouchableOpacity
                className="absolute left-6 top-1/2 -translate-y-4 z-50 bg-black/50 p-3 rounded-full"
                onPress={() => navigateZoom('prev')}
              >
                <ChevronLeft size={24} color="#ffffff" />
              </TouchableOpacity>
              
              <TouchableOpacity
                className="absolute right-6 top-1/2 -translate-y-4 z-50 bg-black/50 p-3 rounded-full"
                onPress={() => navigateZoom('next')}
              >
                <ChevronRight size={24} color="#ffffff" />
              </TouchableOpacity>
            </>
          )}

          {/* Image */}
          <ScrollView
            maximumZoomScale={3}
            minimumZoomScale={1}
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}
            className="flex-1"
            contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
          >
            <Image
              source={{ uri: images[zoomIndex] }}
              className="w-full h-full"
              resizeMode="contain"
            />
          </ScrollView>

          {/* Zoom Indicator */}
          <View className="absolute bottom-6 left-0 right-0 items-center">
            <View className="bg-black/50 rounded-full px-4 py-2">
              <Text className="text-white text-sm">
                {zoomIndex + 1} / {images.length}
              </Text>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};

import { Text } from 'react-native';