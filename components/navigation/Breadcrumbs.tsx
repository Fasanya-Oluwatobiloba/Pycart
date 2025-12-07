import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { ChevronRight, Home } from 'lucide-react-native';

interface BreadcrumbItem {
  label: string;
  path?: string;
  onPress?: () => void;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  separator?: React.ReactNode;
  homeIcon?: boolean;
  maxItems?: number;
  className?: string;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  items,
  separator = <ChevronRight size={16} color="#64748b" />,
  homeIcon = true,
  maxItems,
  className = '',
}) => {
  const displayItems = maxItems && items.length > maxItems 
    ? [...items.slice(0, 1), { label: '...' }, ...items.slice(-1)]
    : items;

  const renderItem = (item: BreadcrumbItem, index: number) => {
    const isLast = index === displayItems.length - 1;
    const isEllipsis = item.label === '...';

    if (isEllipsis) {
      return (
        <View key={index} className="mx-2">
          <Text className="text-gray-500">...</Text>
        </View>
      );
    }

    if (isLast) {
      return (
        <Text
          key={index}
          className="text-white font-semibold text-sm"
        >
          {item.label}
        </Text>
      );
    }

    return (
      <TouchableOpacity
        key={index}
        onPress={item.onPress}
        activeOpacity={0.7}
        className="flex-row items-center"
      >
        {index === 0 && homeIcon ? (
          <Home size={16} color="#8b5cf6" className="mr-1" />
        ) : null}
        <Text className="text-primary-400 text-sm">
          {item.label}
        </Text>
        {!isLast && <View className="mx-2">{separator}</View>}
      </TouchableOpacity>
    );
  };

  return (
    <View className={`flex-row items-center flex-wrap ${className}`}>
      {displayItems.map((item, index) => renderItem(item, index))}
    </View>
  );
};