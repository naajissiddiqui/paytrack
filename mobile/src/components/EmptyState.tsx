import React from 'react';
import { Text, View } from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import { PrimaryButton } from './PrimaryButton';

interface EmptyStateProps {
  title?: string;
  message?: string;
  actionLabel?: string;
  onAction: () => void;
}

export function EmptyState({
  title = 'No payments yet',
  message = 'Your payment activity list is empty. Add your first payment record to start tracking.',
  actionLabel = 'Add First Payment',
  onAction,
}: EmptyStateProps) {
  return (
    <View className="items-center justify-center rounded-3xl border border-dashed border-neutral-300 bg-white px-6 py-12">
      <View className="mb-4 h-14 w-14 items-center justify-center rounded-full bg-neutral-100">
        <Ionicons name="receipt-outline" size={26} color="#525252" />
      </View>
      <Text className="mb-2 text-center text-lg font-semibold text-neutral-900">
        {title}
      </Text>
      <Text className="mb-6 text-center text-sm leading-5 text-neutral-500">
        {message}
      </Text>
      <View className="w-full max-w-[240px]">
        <PrimaryButton
          title={actionLabel}
          onPress={onAction}
          iconName="add-circle-outline"
        />
      </View>
    </View>
  );
}
