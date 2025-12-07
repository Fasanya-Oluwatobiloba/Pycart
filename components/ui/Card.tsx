import React from 'react';
import { View, ViewProps } from 'react-native';

type CardVariant = 'default' | 'elevated' | 'outline' | 'filled';
type CardRounded = 'sm' | 'md' | 'lg' | 'xl' | 'full';

interface CardProps extends ViewProps {
  children: React.ReactNode;
  variant?: CardVariant;
  padding?: boolean;
  rounded?: CardRounded;
  shadow?: 'sm' | 'md' | 'lg' | 'xl' | 'none';
}

const variantClasses: Record<CardVariant, string> = {
  default: 'bg-dark-800',
  elevated: 'bg-dark-800 shadow-lg shadow-black/20',
  outline: 'bg-transparent border border-dark-600',
  filled: 'bg-dark-700',
};

const paddingClasses = 'p-4';
const roundedClasses: Record<CardRounded, string> = {
  sm: 'rounded',
  md: 'rounded-lg',
  lg: 'rounded-xl',
  xl: 'rounded-2xl',
  full: 'rounded-full',
};

const shadowClasses: Record<NonNullable<CardProps['shadow']>, string> = {
  sm: 'shadow-sm',
  md: 'shadow',
  lg: 'shadow-lg',
  xl: 'shadow-xl',
  none: '',
};

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  padding = true,
  rounded = 'lg',
  shadow = 'none',
  className = '',
  ...props
}) => {
  return (
    <View
      className={`
        ${variantClasses[variant]}
        ${padding ? paddingClasses : ''}
        ${roundedClasses[rounded]}
        ${shadowClasses[shadow]}
        ${className}
      `}
      {...props}
    >
      {children}
    </View>
  );
};