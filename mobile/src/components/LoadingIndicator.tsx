import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';

interface LoadingIndicatorProps {
  message?: string;
}

export function LoadingIndicator({
  message = 'Loading payment activity...',
}: LoadingIndicatorProps) {
  return (
    <View
      className="flex-1 items-center justify-center px-6 py-12"
      accessibilityRole="progressbar"
      accessibilityLabel={message}
    >
      <View className="mb-4 h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50">
        <ActivityIndicator size="small" color="#059669" />
      </View>
      <Text className="text-sm font-medium text-neutral-600">{message}</Text>
    </View>
  );
}
