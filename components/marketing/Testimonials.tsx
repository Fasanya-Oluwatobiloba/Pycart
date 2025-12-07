import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { Star, Quote } from 'lucide-react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const TESTIMONIAL_WIDTH = SCREEN_WIDTH * 0.8;

const testimonials = [
  {
    id: '1',
    name: 'Sarah Johnson',
    role: 'Fashion Blogger',
    rating: 5,
    comment: 'The quality of products on Picart is exceptional. Fast shipping and great customer service!',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786',
    date: '2 weeks ago',
  },
  {
    id: '2',
    name: 'Michael Chen',
    role: 'Tech Enthusiast',
    rating: 4,
    comment: 'Found the perfect headphones at a great price. The entire shopping experience was smooth.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d',
    date: '1 month ago',
  },
  {
    id: '3',
    name: 'Emma Wilson',
    role: 'Interior Designer',
    rating: 5,
    comment: 'Love the curated selection of home decor. Every item I\'ve purchased has exceeded expectations.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80',
    date: '3 days ago',
  },
  {
    id: '4',
    name: 'David Park',
    role: 'Fitness Coach',
    rating: 5,
    comment: 'The sports equipment I bought is top-notch. Great quality and arrived sooner than expected.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e',
    date: '2 months ago',
  },
];

interface TestimonialsProps {
  title?: string;
  subtitle?: string;
  showRatings?: boolean;
  showAvatars?: boolean;
  autoPlay?: boolean;
  autoPlayInterval?: number;
}

export const Testimonials: React.FC<TestimonialsProps> = ({
  title = 'Customer Reviews',
  subtitle = 'What our customers say about us',
  showRatings = true,
  showAvatars = true,
  autoPlay = false,
  autoPlayInterval = 5000,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const renderStars = (rating: number) => (
    <View className="flex-row mb-2">
      {[...Array(5)].map((_, index) => (
        <Star
          key={index}
          size={16}
          color={index < rating ? '#f59e0b' : '#475569'}
          fill={index < rating ? '#f59e0b' : 'transparent'}
          className="mr-1"
        />
      ))}
    </View>
  );

  const renderTestimonial = (testimonial: any, index: number) => (
    <View
      key={testimonial.id}
      className="bg-dark-800 rounded-2xl p-6 mx-4"
      style={{ width: TESTIMONIAL_WIDTH }}
    >
      {/* Quote Icon */}
      <View className="absolute top-4 left-4 opacity-10">
        <Quote size={40} color="#8b5cf6" />
      </View>

      {/* Rating */}
      {showRatings && renderStars(testimonial.rating)}

      {/* Comment */}
      <Text className="text-white text-lg mb-6 italic">
        "{testimonial.comment}"
      </Text>

      {/* Customer Info */}
      <View className="flex-row items-center">
        {showAvatars && (
          <Image
            source={{ uri: testimonial.avatar }}
            className="w-12 h-12 rounded-full mr-4"
            resizeMode="cover"
          />
        )}
        <View className="flex-1">
          <Text className="text-white font-bold text-base">
            {testimonial.name}
          </Text>
          <Text className="text-gray-400 text-sm">
            {testimonial.role}
          </Text>
        </View>
        <Text className="text-gray-500 text-sm">
          {testimonial.date}
        </Text>
      </View>
    </View>
  );

  return (
    <View className="mb-8">
      {/* Header */}
      <View className="px-6 mb-6">
        <Text className="text-2xl font-bold text-white mb-2">
          {title}
        </Text>
        <Text className="text-gray-400">
          {subtitle}
        </Text>
      </View>

      {/* Testimonials Carousel */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        decelerationRate="fast"
        onScroll={(event) => {
          const contentOffsetX = event.nativeEvent.contentOffset.x;
          const newIndex = Math.round(contentOffsetX / (TESTIMONIAL_WIDTH + 32));
          setCurrentIndex(newIndex);
        }}
        scrollEventThrottle={16}
      >
        {testimonials.map((testimonial, index) => (
          <View key={testimonial.id}>
            {renderTestimonial(testimonial, index)}
          </View>
        ))}
      </ScrollView>

      {/* Indicators */}
      <View className="flex-row justify-center mt-6">
        {testimonials.map((_, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => {
              setCurrentIndex(index);
            }}
            className="mx-1"
          >
            <View
              className={`w-2 h-2 rounded-full ${
                currentIndex === index
                  ? 'bg-primary-500 w-6'
                  : 'bg-dark-600'
              }`}
            />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};