import React from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';

interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  iconName?: React.ComponentProps<typeof Ionicons>['name'];
  testID?: string;
}

export function PrimaryButton({
  title,
  onPress,
  disabled = false,
  loading = false,
  iconName,
  testID,
}: PrimaryButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      testID={testID}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      className={`min-h-[52px] flex-row items-center justify-center rounded-2xl bg-neutral-900 px-5 ${
        isDisabled ? 'opacity-50' : 'active:bg-neutral-800'
      }`}
    >
      {loading ? (
        <ActivityIndicator size="small" color="#FFFFFF" className="mr-2" />
      ) : iconName ? (
        <View className="mr-2">
          <Ionicons name={iconName} size={18} color="#FFFFFF" />
        </View>
      ) : null}
      <Text className="text-base font-semibold tracking-tight text-white">
        {loading ? 'Please wait...' : title}
      </Text>
    </Pressable>
  );
}
