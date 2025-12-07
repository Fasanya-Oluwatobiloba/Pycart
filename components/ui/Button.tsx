import React from 'react';
import { 
  TouchableOpacity, 
  Text, 
  ActivityIndicator, 
  TouchableOpacityProps,
} from 'react-native';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'danger' | 'success' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  titleClassName?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-primary-600 active:bg-primary-700',
  secondary: 'bg-dark-700 active:bg-dark-600',
  outline: 'bg-transparent border border-dark-600 active:bg-dark-800',
  danger: 'bg-danger active:bg-red-700',
  success: 'bg-success active:bg-emerald-700',
  ghost: 'bg-transparent active:bg-dark-800',
};

const textColorClasses: Record<ButtonVariant, string> = {
  primary: 'text-white',
  secondary: 'text-white',
  outline: 'text-gray-300',
  danger: 'text-white',
  success: 'text-white',
  ghost: 'text-gray-300',
};

const sizeClasses: Record<ButtonSize, { padding: string; textSize: string; height: string }> = {
  sm: { padding: 'px-3 py-2', textSize: 'text-sm', height: 'h-9' },
  md: { padding: 'px-4 py-2.5', textSize: 'text-sm', height: 'h-10' },
  lg: { padding: 'px-6 py-3', textSize: 'text-base', height: 'h-12' },
  xl: { padding: 'px-8 py-4', textSize: 'text-lg', height: 'h-14' },
};

export const Button: React.FC<ButtonProps> = ({
  title,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  className = '',
  titleClassName = '',
  ...props
}) => {
  const sizeConfig = sizeClasses[size];
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      className={`
        ${variantClasses[variant]}
        ${sizeConfig.padding}
        ${sizeConfig.height}
        ${fullWidth ? 'w-full' : ''}
        rounded-lg
        flex-row
        items-center
        justify-center
        ${isDisabled ? 'opacity-50' : 'active:opacity-90'}
        ${className}
      `}
      disabled={isDisabled}
      activeOpacity={0.8}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'outline' || variant === 'ghost' ? '#94a3b8' : '#FFFFFF'} />
      ) : (
        <>
          {leftIcon && <View className="mr-2">{leftIcon}</View>}
          <Text className={`
            ${textColorClasses[variant]}
            ${sizeConfig.textSize}
            font-semibold
            text-center
            ${titleClassName}
          `}>
            {title}
          </Text>
          {rightIcon && <View className="ml-2">{rightIcon}</View>}
        </>
      )}
    </TouchableOpacity>
  );
};

import { View } from 'react-native';