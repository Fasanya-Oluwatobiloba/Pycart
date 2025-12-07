import React from 'react';
import {
  View,
  SafeAreaView,
  StatusBar,
  ScrollView,
  RefreshControl,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface ScreenWrapperProps {
  children: React.ReactNode;
  backgroundColor?: string;
  statusBarColor?: string;
  statusBarStyle?: 'light-content' | 'dark-content';
  scrollable?: boolean;
  refreshControl?: {
    refreshing: boolean;
    onRefresh: () => void;
    colors?: string[];
    tintColor?: string;
  };
  className?: string;
  contentClassName?: string;
}

export const ScreenWrapper: React.FC<ScreenWrapperProps> = ({
  children,
  backgroundColor = '#0f172a',
  statusBarColor = '#0f172a',
  statusBarStyle = 'light-content',
  scrollable = false,
  refreshControl,
  className = '',
  contentClassName = '',
}) => {
  const insets = useSafeAreaInsets();

  const paddingTop = Platform.OS === 'ios' ? insets.top : StatusBar.currentHeight || insets.top;

  const content = (
    <View className={`flex-1 ${contentClassName}`}>
      {children}
    </View>
  );

  return (
    <SafeAreaView className={`flex-1 ${className}`} style={{ backgroundColor }}>
      <StatusBar
        barStyle={statusBarStyle}
        backgroundColor={statusBarColor}
        translucent={true}
      />
      
      <View
        className="flex-1"
        style={{
          paddingTop,
        }}
      >
        {scrollable ? (
          <ScrollView
            className="flex-1"
            showsVerticalScrollIndicator={false}
            refreshControl={
              refreshControl && (
                <RefreshControl
                  refreshing={refreshControl.refreshing}
                  onRefresh={refreshControl.onRefresh}
                  colors={refreshControl.colors || ['#8b5cf6']}
                  tintColor={refreshControl.tintColor || '#8b5cf6'}
                />
              )
            }
          >
            {content}
          </ScrollView>
        ) : (
          content
        )}
      </View>
    </SafeAreaView>
  );
};