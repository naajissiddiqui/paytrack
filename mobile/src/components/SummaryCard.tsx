import React from 'react';
import { Text, View } from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import { formatINR } from '../utils/currency';

interface SummaryCardProps {
  totalAmount: number;
  transactionCount: number;
}

export function SummaryCard({
  totalAmount,
  transactionCount,
}: SummaryCardProps) {
  const countLabel =
    transactionCount === 1
      ? '1 payment recorded'
      : `${transactionCount} payments recorded`;

  return (
    <View className="overflow-hidden rounded-3xl bg-neutral-900 p-6">
      <View className="mb-4 flex-row items-center justify-between">
        <View className="flex-row items-center">
          <View className="mr-2 h-2 w-2 rounded-full bg-emerald-400" />
          <Text className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
            Total Payments
          </Text>
        </View>
        <View className="h-9 w-9 items-center justify-center rounded-xl bg-neutral-800">
          <Ionicons name="wallet-outline" size={18} color="#34D399" />
        </View>
      </View>

      <Text
        className="text-4xl font-bold tracking-tight text-white"
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.6}
        testID="total-payments-amount"
      >
        {formatINR(totalAmount)}
      </Text>

      <View className="mt-5 border-t border-neutral-800 pt-4">
        <Text className="text-xs font-medium text-neutral-400">
          {countLabel}
        </Text>
      </View>
    </View>
  );
}
