import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Modal,
  TextInput,
  FlatList,
} from 'react-native';
import { ChevronDown, ChevronUp, Check, Search } from 'lucide-react-native';

interface SelectOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
  disabled?: boolean;
}

interface SelectProps {
  value: string;
  onValueChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  label?: string;
  error?: string;
  searchable?: boolean;
  disabled?: boolean;
  className?: string;
}

export const Select: React.FC<SelectProps> = ({
  value,
  onValueChange,
  options,
  placeholder = 'Select an option',
  label,
  error,
  searchable = false,
  disabled = false,
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  
  const selectedOption = options.find(option => option.value === value);
  const filteredOptions = searchable && search 
    ? options.filter(option => 
        option.label.toLowerCase().includes(search.toLowerCase())
      )
    : options;

  const handleSelect = (optionValue: string) => {
    onValueChange(optionValue);
    setIsOpen(false);
    setSearch('');
  };

  return (
    <View className={`mb-4 ${className}`}>
      {label && (
        <Text className="text-sm font-medium text-gray-300 mb-2">
          {label}
        </Text>
      )}
      
      <TouchableOpacity
        className={`
          bg-dark-800
          border
          ${error ? 'border-danger' : 'border-dark-600'}
          rounded-lg
          px-4
          py-3
          flex-row
          items-center
          justify-between
          ${disabled ? 'opacity-50' : 'active:bg-dark-700'}
        `}
        onPress={() => !disabled && setIsOpen(true)}
        disabled={disabled}
        activeOpacity={0.7}
      >
        <Text className={`text-base ${selectedOption ? 'text-white' : 'text-gray-500'}`}>
          {selectedOption ? selectedOption.label : placeholder}
        </Text>
        {isOpen ? (
          <ChevronUp size={20} color="#64748b" />
        ) : (
          <ChevronDown size={20} color="#64748b" />
        )}
      </TouchableOpacity>

      {error && (
        <Text className="text-danger text-sm mt-1">
          {error}
        </Text>
      )}

      <Modal
        visible={isOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsOpen(false)}
      >
        <TouchableOpacity
          className="flex-1 bg-black/50 justify-center items-center p-4"
          activeOpacity={1}
          onPress={() => setIsOpen(false)}
        >
          <TouchableOpacity
            className="w-full max-w-md bg-dark-900 rounded-xl border border-dark-700 max-h-[400px]"
            activeOpacity={1}
            onPress={e => e.stopPropagation()}
          >
            {/* Header */}
            <View className="p-4 border-b border-dark-700">
              {searchable ? (
                <View className="flex-row items-center bg-dark-800 rounded-lg px-3 py-2">
                  <Search size={18} color="#64748b" />
                  <TextInput
                    className="flex-1 text-white ml-2 text-base"
                    placeholder="Search..."
                    placeholderTextColor="#64748b"
                    value={search}
                    onChangeText={setSearch}
                    autoFocus
                  />
                </View>
              ) : (
                <Text className="text-white font-bold text-lg">
                  {placeholder}
                </Text>
              )}
            </View>

            {/* Options List */}
            <FlatList
              data={filteredOptions}
              keyExtractor={item => item.value}
              renderItem={({ item }) => (
                <TouchableOpacity
                  className={`
                    px-4 py-3 flex-row items-center justify-between
                    ${item.disabled ? 'opacity-50' : 'active:bg-dark-700'}
                    ${item.value === value ? 'bg-primary-500/10' : ''}
                  `}
                  onPress={() => !item.disabled && handleSelect(item.value)}
                  disabled={item.disabled}
                >
                  <View className="flex-row items-center flex-1">
                    {item.icon && (
                      <View className="mr-3">{item.icon}</View>
                    )}
                    <Text className={`
                      text-base
                      ${item.value === value ? 'text-primary-400 font-semibold' : 'text-white'}
                      ${item.disabled ? 'text-gray-500' : ''}
                    `}>
                      {item.label}
                    </Text>
                  </View>
                  {item.value === value && (
                    <Check size={18} color="#8b5cf6" />
                  )}
                </TouchableOpacity>
              )}
              ListEmptyComponent={
                <View className="p-4 items-center">
                  <Text className="text-gray-400">No options found</Text>
                </View>
              }
            />

            {/* Footer */}
            <TouchableOpacity
              className="p-4 border-t border-dark-700 active:bg-dark-800"
              onPress={() => setIsOpen(false)}
            >
              <Text className="text-primary-400 text-center font-semibold">
                Close
              </Text>
            </TouchableOpacity>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};