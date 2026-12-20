import React from 'react';
import { Text, TextInput, TextInputProps, View } from 'react-native';

interface InputFieldProps extends TextInputProps {
  label: string;
  error?: string;
  prefix?: string;
  helperText?: string;
  characterCount?: {
    current: number;
    max: number;
  };
}

export function InputField({
  label,
  error,
  prefix,
  helperText,
  characterCount,
  multiline,
  editable = true,
  ...textInputProps
}: InputFieldProps) {
  const hasError = Boolean(error);
  const borderClass = hasError
    ? 'border-red-500 bg-red-50/40'
    : 'border-neutral-200 bg-white';

  return (
    <View className="mb-5">
      <View className="mb-2 flex-row items-center justify-between">
        <Text className="text-sm font-semibold text-neutral-800">
          {label}
          <Text className="text-red-500"> *</Text>
        </Text>
        {characterCount ? (
          <Text className="text-xs font-medium text-neutral-400">
            {characterCount.current}/{characterCount.max}
          </Text>
        ) : null}
      </View>

      <View
        className={`flex-row rounded-2xl border px-4 ${
          multiline ? 'min-h-[104px] items-start py-3' : 'h-[52px] items-center'
        } ${borderClass} ${editable ? '' : 'opacity-60'}`}
      >
        {prefix ? (
          <Text className="mr-2 text-base font-semibold text-neutral-500">
            {prefix}
          </Text>
        ) : null}
        <TextInput
          className={`flex-1 text-base text-neutral-900 ${
            multiline ? 'min-h-[80px]' : ''
          }`}
          placeholderTextColor="#9CA3AF"
          editable={editable}
          multiline={multiline}
          textAlignVertical={multiline ? 'top' : 'center'}
          {...textInputProps}
        />
      </View>

      {hasError ? (
        <Text className="mt-1.5 text-xs font-medium text-red-600">{error}</Text>
      ) : helperText ? (
        <Text className="mt-1.5 text-xs text-neutral-400">{helperText}</Text>
      ) : null}
    </View>
  );
}
