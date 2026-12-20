import React from 'react';
import { Text, View } from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import { PrimaryButton } from './PrimaryButton';

interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry: () => void;
}

export function ErrorState({
  title = 'Unable to load payments',
  message,
  onRetry,
}: ErrorStateProps) {
  return (
    <View className="flex-1 items-center justify-center px-6 py-12">
      <View className="w-full rounded-3xl border border-red-100 bg-white p-6 items-center">
        <View className="mb-4 h-14 w-14 items-center justify-center rounded-full bg-red-50">
          <Ionicons name="cloud-offline-outline" size={26} color="#DC2626" />
        </View>
        <Text className="mb-2 text-center text-lg font-semibold text-neutral-900">
          {title}
        </Text>
        <Text className="mb-6 text-center text-sm leading-5 text-neutral-500">
          {message}
        </Text>
        <View className="w-full">
          <PrimaryButton
            title="Retry"
            onPress={onRetry}
            iconName="refresh-outline"
          />
        </View>
      </View>
    </View>
  );
}
