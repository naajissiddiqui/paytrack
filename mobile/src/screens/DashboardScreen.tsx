import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@react-native-vector-icons/ionicons';
import { APP_NAME } from '../constants/config';
import {
  extractApiError,
  useGetPaymentsQuery,
} from '../services/paymentApi';
import { Payment, RootStackParamList } from '../types/payment';
import { calculateTotalPayments } from '../utils/currency';
import { EmptyState } from '../components/EmptyState';
import { ErrorState } from '../components/ErrorState';
import { LoadingIndicator } from '../components/LoadingIndicator';
import { PaymentCard } from '../components/PaymentCard';
import { PrimaryButton } from '../components/PrimaryButton';
import { SummaryCard } from '../components/SummaryCard';

type DashboardScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Dashboard'
>;

export function DashboardScreen({ navigation, route }: DashboardScreenProps) {
  const {
    data: payments = [],
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useGetPaymentsQuery();

  const [successBanner, setSuccessBanner] = useState<string | null>(null);
  const [refreshErrorDismissed, setRefreshErrorDismissed] = useState(false);

  const routeSuccessMessage = route.params?.successMessage;

  useEffect(() => {
    if (!routeSuccessMessage) {
      return;
    }

    setSuccessBanner(routeSuccessMessage);
    navigation.setParams({ successMessage: undefined });

    const timer = setTimeout(() => {
      setSuccessBanner(null);
    }, 4500);

    return () => clearTimeout(timer);
  }, [routeSuccessMessage, navigation]);

  useEffect(() => {
    if (!isError) {
      setRefreshErrorDismissed(false);
    }
  }, [isError]);

  const totalAmount = useMemo(
    () => calculateTotalPayments(payments),
    [payments],
  );

  const handleNavigateToAddPayment = useCallback(() => {
    navigation.navigate('AddPayment');
  }, [navigation]);

  const handleRetry = useCallback(() => {
    setRefreshErrorDismissed(false);
    refetch();
  }, [refetch]);

  const renderPaymentItem = useCallback(
    ({ item }: { item: Payment }) => <PaymentCard payment={item} />,
    [],
  );

  const keyExtractor = useCallback((item: Payment) => item.id, []);

  const errorMessage = extractApiError(error).message;

  const renderHeader = () => (
    <View className="pb-4">
      <View className="mb-5 flex-row items-center justify-between">
        <View>
          <Text className="text-2xl font-bold tracking-tight text-neutral-900">
            {APP_NAME}
          </Text>
          <Text className="mt-0.5 text-xs font-medium text-neutral-500">
            Payment Activity Tracker
          </Text>
        </View>
        <View
          className="h-11 w-11 items-center justify-center rounded-full border border-neutral-200 bg-white"
          accessibilityLabel="User profile icon"
        >
          <Ionicons name="person-outline" size={20} color="#171717" />
        </View>
      </View>

      {successBanner ? (
        <View
          className="mb-4 flex-row items-center rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3"
          accessibilityRole="alert"
        >
          <Ionicons name="checkmark-circle" size={20} color="#059669" />
          <Text className="mx-3 flex-1 text-sm font-medium text-emerald-900">
            {successBanner}
          </Text>
          <Pressable
            onPress={() => setSuccessBanner(null)}
            hitSlop={8}
            accessibilityLabel="Dismiss success message"
          >
            <Ionicons name="close" size={18} color="#047857" />
          </Pressable>
        </View>
      ) : null}

      {isError && payments.length > 0 && !refreshErrorDismissed ? (
        <View
          className="mb-4 flex-row items-start rounded-2xl border border-red-200 bg-red-50 px-4 py-3"
          accessibilityRole="alert"
        >
          <Ionicons name="alert-circle-outline" size={20} color="#DC2626" />
          <View className="mx-3 flex-1">
            <Text className="text-sm font-semibold text-red-900">
              Refresh failed
            </Text>
            <Text className="mt-0.5 text-xs text-red-700">{errorMessage}</Text>
          </View>
          <Pressable
            onPress={() => setRefreshErrorDismissed(true)}
            hitSlop={8}
            accessibilityLabel="Dismiss error message"
          >
            <Ionicons name="close" size={18} color="#B91C1C" />
          </Pressable>
        </View>
      ) : null}

      <SummaryCard
        totalAmount={totalAmount}
        transactionCount={payments.length}
      />

      {payments.length > 0 ? (
        <>
          <View className="mt-4">
            <PrimaryButton
              title="Add Payment"
              onPress={handleNavigateToAddPayment}
              iconName="add-circle-outline"
              testID="add-payment-button"
            />
          </View>

          <View className="mt-7 mb-1 flex-row items-center justify-between">
            <Text className="text-base font-bold text-neutral-900">
              Recent Activity
            </Text>
            <Text className="text-xs font-medium text-neutral-400">
              Newest first
            </Text>
          </View>
        </>
      ) : (
        <View className="mt-6" />
      )}
    </View>
  );

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 bg-surface" edges={['top', 'left', 'right']}>
        <View className="px-5 pt-4">
          <Text className="text-2xl font-bold tracking-tight text-neutral-900">
            {APP_NAME}
          </Text>
          <Text className="mt-0.5 text-xs font-medium text-neutral-500">
            Payment Activity Tracker
          </Text>
        </View>
        <LoadingIndicator message="Fetching payment records..." />
      </SafeAreaView>
    );
  }

  if (isError && payments.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-surface" edges={['top', 'left', 'right']}>
        <View className="px-5 pt-4">
          <Text className="text-2xl font-bold tracking-tight text-neutral-900">
            {APP_NAME}
          </Text>
          <Text className="mt-0.5 text-xs font-medium text-neutral-500">
            Payment Activity Tracker
          </Text>
        </View>
        <ErrorState message={errorMessage} onRetry={handleRetry} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={['top', 'left', 'right']}>
      <FlatList
        data={payments}
        keyExtractor={keyExtractor}
        renderItem={renderPaymentItem}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={
          <EmptyState onAction={handleNavigateToAddPayment} />
        }
        contentContainerStyle={[
          styles.listContent,
          payments.length === 0 ? styles.emptyListContent : null,
        ]}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isFetching && !isLoading}
            onRefresh={handleRetry}
            tintColor="#059669"
            colors={['#059669']}
          />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 32,
  },
  emptyListContent: {
    flexGrow: 1,
  },
});
