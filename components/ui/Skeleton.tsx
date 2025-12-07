import React, { useEffect, useRef } from 'react';
import { View, Animated, Easing, StyleSheet } from 'react-native';

interface SkeletonProps {
  variant?: 'text' | 'circular' | 'rectangular' | 'rounded';
  width?: number | string;
  height?: number | string;
  animation?: 'pulse' | 'wave' | 'none';
  count?: number;
  style?: any;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  variant = 'text',
  width = '100%',
  height = 20,
  animation = 'pulse',
  count = 1,
  style,
}) => {
  const opacityAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (animation === 'pulse') {
      const pulseAnimation = Animated.loop(
        Animated.sequence([
          Animated.timing(opacityAnim, {
            toValue: 0.3,
            duration: 800,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(opacityAnim, {
            toValue: 1,
            duration: 800,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ])
      );

      pulseAnimation.start();

      return () => {
        pulseAnimation.stop();
      };
    } else if (animation === 'wave') {
      const waveAnimation = Animated.loop(
        Animated.sequence([
          Animated.timing(opacityAnim, {
            toValue: 0.5,
            duration: 1000,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(opacityAnim, {
            toValue: 1,
            duration: 1000,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ])
      );

      waveAnimation.start();

      return () => {
        waveAnimation.stop();
      };
    }
  }, [animation, opacityAnim]);

  const getBorderRadius = () => {
    switch (variant) {
      case 'circular':
        return 9999;
      case 'rounded':
        return 8;
      case 'text':
        return 4;
      case 'rectangular':
      default:
        return 0;
    }
  };

  const getWidth = () => {
    if (typeof width === 'string') {
      // Handle percentage strings
      if (width.endsWith('%')) {
        return width;
      }
      // Try to parse number from string
      const num = parseFloat(width);
      return isNaN(num) ? '100%' : num;
    }
    return width;
  };

  const getHeight = () => {
    if (typeof height === 'string') {
      // Handle percentage strings
      if (height.endsWith('%')) {
        return height;
      }
      // Try to parse number from string
      const num = parseFloat(height);
      return isNaN(num) ? 20 : num;
    }
    return height;
  };

  const skeletonStyle = {
    backgroundColor: '#334155', // dark-700
    borderRadius: getBorderRadius(),
    width: getWidth(),
    height: getHeight(),
    opacity: animation === 'none' ? 1 : opacityAnim,
  };

  const skeletonElements = Array.from({ length: count }, (_, index) => (
    <Animated.View
      key={index}
      style={[skeletonStyle, style]}
    />
  ));

  if (count > 1) {
    return (
      <View style={{ gap: 8 }}>
        {skeletonElements}
      </View>
    );
  }

  return skeletonElements[0];
};