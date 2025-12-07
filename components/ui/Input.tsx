import React from 'react';
import { 
  TextInput, 
  TextInputProps, 
  View, 
  Text,
  TouchableOpacity,
} from 'react-native';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerClassName?: string;
  labelClassName?: string;
  errorClassName?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  leftIcon,
  rightIcon,
  containerClassName = '',
  labelClassName = '',
  errorClassName = '',
  className = '',
  ...props
}) => {
  return (
    <View className={`mb-4 ${containerClassName}`}>
      {label && (
        <Text className={`text-sm font-medium text-gray-300 mb-2 ${labelClassName}`}>
          {label}
        </Text>
      )}
      
      <View className="relative">
        {leftIcon && (
          <View className="absolute left-3 top-0 bottom-0 justify-center z-10">
            {leftIcon}
          </View>
        )}
        
        <TextInput
          className={`
            bg-dark-800
            border
            ${error ? 'border-danger' : 'border-dark-600'}
            text-white
            rounded-lg
            text-base
            py-3
            ${leftIcon ? 'pl-12' : 'pl-4'}
            ${rightIcon ? 'pr-12' : 'pr-4'}
            placeholder:text-gray-500
            focus:border-primary-500
            ${props.editable === false ? 'opacity-60' : ''}
            ${className}
          `}
          placeholderTextColor="#64748b"
          selectionColor="#8b5cf6"
          {...props}
        />
        
        {rightIcon && (
          <View className="absolute right-3 top-0 bottom-0 justify-center z-10">
            {rightIcon}
          </View>
        )}
      </View>
      
      {error && (
        <Text className={`text-danger text-sm mt-1 ${errorClassName}`}>
          {error}
        </Text>
      )}
    </View>
  );
};