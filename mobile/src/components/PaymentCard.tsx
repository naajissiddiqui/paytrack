import React from 'react';
import { Text, View } from 'react-native';
import { Payment } from '../types/payment';
import { formatINR } from '../utils/currency';
import { formatPaymentDate, getInitials } from '../utils/date';

interface PaymentCardProps {
  payment: Payment;
}

export function PaymentCard({ payment }: PaymentCardProps) {
  const initials = getInitials(payment.recipient);

  return (
    <View className="mb-3 flex-row items-center rounded-2xl border border-neutral-200/80 bg-white p-4">
      <View className="mr-3.5 h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-50 border border-emerald-100">
        <Text className="text-sm font-bold text-emerald-700">{initials}</Text>
      </View>

      <View className="mr-3 min-w-0 flex-1">
        <Text
          className="text-[15px] font-semibold text-neutral-900"
          numberOfLines={1}
          ellipsizeMode="tail"
        >
          {payment.recipient}
        </Text>
        <Text
          className="mt-0.5 text-[13px] text-neutral-500"
          numberOfLines={2}
          ellipsizeMode="tail"
        >
          {payment.description}
        </Text>
        <Text className="mt-1.5 text-[11px] font-medium text-neutral-400">
          {formatPaymentDate(payment.date)}
        </Text>
      </View>

      <View className="shrink-0 items-end">
        <Text
          className="text-[15px] font-bold text-neutral-900"
          numberOfLines={1}
        >
          {formatINR(payment.amount)}
        </Text>
      </View>
    </View>
  );
}
