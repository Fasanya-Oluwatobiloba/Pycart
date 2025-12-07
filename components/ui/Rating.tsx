import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Star } from 'lucide-react-native';

interface RatingProps {
  rating: number;
  onRatingChange?: (rating: number) => void;
  maxRating?: number;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  readOnly?: boolean;
  showValue?: boolean;
  className?: string;
}

export const Rating: React.FC<RatingProps> = ({
  rating,
  onRatingChange,
  maxRating = 5,
  size = 'md',
  readOnly = false,
  showValue = false,
  className = '',
}) => {
  const [hoverRating, setHoverRating] = useState(0);

  const sizeClasses = {
    sm: { iconSize: 16, textSize: 'text-sm' },
    md: { iconSize: 20, textSize: 'text-base' },
    lg: { iconSize: 24, textSize: 'text-lg' },
    xl: { iconSize: 32, textSize: 'text-xl' },
  };

  const sizeConfig = sizeClasses[size];

  const handlePress = (newRating: number) => {
    if (!readOnly && onRatingChange) {
      onRatingChange(newRating);
    }
  };

  const displayRating = hoverRating || rating;

  return (
    <View className={`flex-row items-center ${className}`}>
      <View className="flex-row">
        {[...Array(maxRating)].map((_, index) => {
          const starValue = index + 1;
          const isFilled = starValue <= displayRating;
          const isHalf = starValue - 0.5 === displayRating;

          return (
            <TouchableOpacity
              key={index}
              onPress={() => handlePress(starValue)}
              onPressIn={() => !readOnly && setHoverRating(starValue)}
              onPressOut={() => !readOnly && setHoverRating(0)}
              disabled={readOnly}
              activeOpacity={readOnly ? 1 : 0.6}
              className="p-1"
            >
              <Star
                size={sizeConfig.iconSize}
                color={isFilled || isHalf ? '#f59e0b' : '#475569'}
                fill={isFilled ? '#f59e0b' : 'transparent'}
              />
            </TouchableOpacity>
          );
        })}
      </View>
      
      {showValue && (
        <Text className={`${sizeConfig.textSize} text-gray-400 ml-2`}>
          {rating.toFixed(1)}
        </Text>
      )}
    </View>
  );
};