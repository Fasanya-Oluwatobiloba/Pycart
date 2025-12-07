import React from 'react';
import { View, Text, ViewProps } from 'react-native';

type BadgeVariant = 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'outline';
type BadgeSize = 'sm' | 'md' | 'lg';

interface BadgeProps extends ViewProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  rounded?: 'sm' | 'md' | 'lg' | 'full';
  withDot?: boolean;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: 'bg-dark-700',
  primary: 'bg-primary-500/20',
  success: 'bg-success/20',
  warning: 'bg-warning/20',
  danger: 'bg-danger/20',
  outline: 'bg-transparent border border-dark-600',
};

const textColorClasses: Record<BadgeVariant, string> = {
  default: 'text-gray-300',
  primary: 'text-primary-400',
  success: 'text-success',
  warning: 'text-warning',
  danger: 'text-danger',
  outline: 'text-gray-300',
};

const sizeClasses: Record<BadgeSize, { padding: string; textSize: string }> = {
  sm: { padding: 'px-2 py-1', textSize: 'text-xs' },
  md: { padding: 'px-3 py-1.5', textSize: 'text-sm' },
  lg: { padding: 'px-4 py-2', textSize: 'text-base' },
};

const roundedClasses: Record<NonNullable<BadgeProps['rounded']>, string> = {
  sm: 'rounded',
  md: 'rounded-lg',
  lg: 'rounded-xl',
  full: 'rounded-full',
};

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'md',
  rounded = 'full',
  withDot = false,
  className = '',
  ...props
}) => {
  const sizeConfig = sizeClasses[size];

  return (
    <View
      className={`
        ${variantClasses[variant]}
        ${sizeConfig.padding}
        ${roundedClasses[rounded]}
        flex-row
        items-center
        self-start
        ${className}
      `}
      {...props}
    >
      {withDot && (
        <View
          className={`
            w-2 h-2 rounded-full mr-2
            ${variant === 'primary' ? 'bg-primary-500' : ''}
            ${variant === 'success' ? 'bg-success' : ''}
            ${variant === 'warning' ? 'bg-warning' : ''}
            ${variant === 'danger' ? 'bg-danger' : ''}
            ${variant === 'default' ? 'bg-gray-400' : ''}
            ${variant === 'outline' ? 'bg-gray-400' : ''}
          `}
        />
      )}
      <Text className={`
        ${textColorClasses[variant]}
        ${sizeConfig.textSize}
        font-medium
      `}>
        {children}
      </Text>
    </View>
  );
};