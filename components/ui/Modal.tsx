import React, { useEffect } from 'react';
import {
  Modal as RNModal,
  ModalProps as RNModalProps,
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { X } from 'lucide-react-native';

interface ModalProps extends RNModalProps {
  title?: string;
  description?: string;
  onClose: () => void;
  showCloseButton?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  preventClose?: boolean;
  footer?: React.ReactNode;
}

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const sizeClasses: Record<NonNullable<ModalProps['size']>, { width: string; maxHeight: string }> = {
  sm: { width: 'w-[300px]', maxHeight: 'max-h-[400px]' },
  md: { width: 'w-[400px]', maxHeight: 'max-h-[500px]' },
  lg: { width: 'w-[500px]', maxHeight: 'max-h-[600px]' },
  xl: { width: 'w-[600px]', maxHeight: 'max-h-[700px]' },
  full: { width: 'w-full', maxHeight: 'max-h-full' },
};

export const Modal: React.FC<ModalProps> = ({
  title,
  description,
  children,
  onClose,
  showCloseButton = true,
  size = 'md',
  preventClose = false,
  footer,
  visible,
  ...props
}) => {
  const sizeConfig = sizeClasses[size];

  useEffect(() => {
    if (visible) {
      // Prevent background scroll
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [visible]);

  const handleBackdropPress = () => {
    if (!preventClose) {
      onClose();
    }
  };

  const handleContentPress = (e: any) => {
    e.stopPropagation();
  };

  return (
    <RNModal
      transparent
      animationType="fade"
      visible={visible}
      statusBarTranslucent
      onRequestClose={preventClose ? undefined : onClose}
      {...props}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <TouchableOpacity
          activeOpacity={1}
          className="flex-1 bg-black/50 justify-center items-center p-4"
          onPress={handleBackdropPress}
        >
          <TouchableOpacity
            activeOpacity={1}
            className={`
              ${sizeConfig.width}
              ${sizeConfig.maxHeight}
              bg-dark-900
              rounded-2xl
              border
              border-dark-700
              shadow-2xl
              shadow-black/50
              overflow-hidden
            `}
            onPress={handleContentPress}
          >
            {/* Header */}
            {(title || description || showCloseButton) && (
              <View className="px-6 pt-6 pb-4 border-b border-dark-700">
                <View className="flex-row justify-between items-start">
                  <View className="flex-1 mr-4">
                    {title && (
                      <Text className="text-xl font-bold text-white mb-1">
                        {title}
                      </Text>
                    )}
                    {description && (
                      <Text className="text-gray-400 text-sm">
                        {description}
                      </Text>
                    )}
                  </View>
                  {showCloseButton && !preventClose && (
                    <TouchableOpacity
                      onPress={onClose}
                      className="p-1 -m-1"
                      hitSlop={{ top: 10, right: 10, bottom: 10, left: 10 }}
                    >
                      <X size={20} color="#94a3b8" />
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            )}

            {/* Content */}
            <ScrollView
              className="flex-1"
              showsVerticalScrollIndicator={false}
              bounces={false}
            >
              <View className="px-6 py-6">
                {children}
              </View>
            </ScrollView>

            {/* Footer */}
            {footer && (
              <View className="px-6 py-4 border-t border-dark-700 bg-dark-800/50">
                {footer}
              </View>
            )}
          </TouchableOpacity>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </RNModal>
  );
};