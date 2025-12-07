import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal } from 'react-native';
import { ChevronDown, Check } from 'lucide-react-native';

export type SortOption = 'featured' | 'price-low' | 'price-high' | 'rating' | 'newest' | 'popular';

interface ProductSortProps {
  sortBy: SortOption;
  onSortChange: (sortBy: SortOption) => void;
  options?: Array<{ value: SortOption; label: string }>;
}

export const ProductSort: React.FC<ProductSortProps> = ({
  sortBy,
  onSortChange,
  options = [
    { value: 'featured', label: 'Featured' },
    { value: 'newest', label: 'Newest' },
    { value: 'popular', label: 'Popular' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Rating' },
  ],
}) => {
  const [modalVisible, setModalVisible] = useState(false);

  const selectedOption = options.find(option => option.value === sortBy) || options[0];

  const handleSelect = (value: SortOption) => {
    onSortChange(value); // Directly pass the value
    setModalVisible(false);
  };

  return (
    <>
      <TouchableOpacity
        className="flex-row items-center bg-dark-800 px-4 py-2.5 rounded-lg"
        onPress={() => setModalVisible(true)}
        activeOpacity={0.7}
      >
        <Text className="text-gray-300 text-sm mr-2">Sort by:</Text>
        <Text className="text-white font-medium text-sm">
          {selectedOption.label}
        </Text>
        <ChevronDown size={16} color="#64748b" className="ml-1" />
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity
          className="flex-1 bg-black/50 justify-end"
          activeOpacity={1}
          onPress={() => setModalVisible(false)}
        >
          <TouchableOpacity
            className="bg-dark-900 rounded-t-2xl p-6"
            activeOpacity={1}
            onPress={e => e.stopPropagation()}
          >
            <Text className="text-white font-bold text-lg mb-6">
              Sort by
            </Text>

            {options.map((option) => (
              <TouchableOpacity
                key={option.value}
                onPress={() => handleSelect(option.value)}
                className="flex-row justify-between items-center py-3"
              >
                <Text
                  className={`text-base ${
                    sortBy === option.value ? 'text-primary-400 font-semibold' : 'text-white'
                  }`}
                >
                  {option.label}
                </Text>
                {sortBy === option.value && (
                  <Check size={20} color="#8b5cf6" />
                )}
              </TouchableOpacity>
            ))}
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </>
  );
};