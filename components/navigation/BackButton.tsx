import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ArrowLeft, ChevronLeft } from 'lucide-react-native';

interface BackButtonProps {
  title?: string;
  icon?: 'arrow' | 'chevron';
  color?: string;
  showText?: boolean;
  position?: 'left' | 'right';
  onPress?: () => void;
  className?: string;
}

export const BackButton: React.FC<BackButtonProps> = ({
  title = 'Back',
  icon = 'arrow',
  color = '#ffffff',
  showText = false,
  position = 'left',
  onPress,
  className = '',
}) => {
  const navigation = useNavigation();

  const handlePress = () => {
    if (onPress) {
      onPress();
    } else if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  const Icon = icon === 'arrow' ? ArrowLeft : ChevronLeft;
  const flexDirection = position === 'right' ? 'flex-row-reverse' : 'flex-row';

  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.7}
      className={`flex-row items-center ${flexDirection} ${className}`}
      hitSlop={{ top: 10, right: 10, bottom: 10, left: 10 }}
    >
      <Icon size={24} color={color} />
      {showText && (
        <Text
          className={`${
            position === 'right' ? 'mr-2' : 'ml-2'
          } text-base font-medium`}
          style={{ color }}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};