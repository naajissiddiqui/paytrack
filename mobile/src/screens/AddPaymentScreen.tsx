import React, { useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@react-native-vector-icons/ionicons';
import {
  MAX_DESCRIPTION_LENGTH,
  MAX_RECIPIENT_LENGTH,
} from '../constants/config';
import {
  extractApiError,
  useCreatePaymentMutation,
} from '../services/paymentApi';
import {
  PaymentFormErrors,
  PaymentFormValues,
  RootStackParamList,
} from '../types/payment';
import { formatINR } from '../utils/currency';
import { validatePaymentForm } from '../utils/validation';
import { InputField } from '../components/InputField';
import { PrimaryButton } from '../components/PrimaryButton';

type AddPaymentScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'AddPayment'
>;

export function AddPaymentScreen({ navigation }: AddPaymentScreenProps) {
  const [values, setValues] = useState<PaymentFormValues>({
    recipient: '',
    amount: '',
    description: '',
  });
  const [errors, setErrors] = useState<PaymentFormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [createPayment, { isLoading }] = useCreatePaymentMutation();

  // Synchronous ref guard prevents rapid double-taps before re-render.
  const isSubmittingRef = useRef(false);

  const handleChange = (field: keyof PaymentFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const handleSubmit = async () => {
    if (isSubmittingRef.current || isLoading) {
      return;
    }

    const validation = validatePaymentForm(values);
    if (!validation.isValid || !validation.parsed) {
      setErrors(validation.errors);
      setSubmitError(null);
      return;
    }

    isSubmittingRef.current = true;
    setErrors({});
    setSubmitError(null);

    try {
      const response = await createPayment(validation.parsed).unwrap();
      const created = response.data;
      navigation.popTo('Dashboard', {
        successMessage: `Added ${formatINR(created.amount)} for ${created.recipient}.`,
      });
    } catch (err) {
      const parsedError = extractApiError(
        err as Parameters<typeof extractApiError>[0],
      );
      setSubmitError(parsedError.message);

      if (parsedError.fieldErrors) {
        setErrors({
          recipient: parsedError.fieldErrors.recipient,
          amount: parsedError.fieldErrors.amount,
          description: parsedError.fieldErrors.description,
        });
      }
    } finally {
      isSubmittingRef.current = false;
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={['bottom', 'left', 'right']}>
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View className="mb-6">
            <Text className="text-xl font-bold tracking-tight text-neutral-900">
              Record a Payment
            </Text>
          </View>

          {submitError ? (
            <View
              className="mb-5 flex-row items-start rounded-2xl border border-red-200 bg-red-50 px-4 py-3"
              accessibilityRole="alert"
            >
              <Ionicons name="alert-circle-outline" size={20} color="#DC2626" />
              <View className="ml-3 flex-1">
                <Text className="text-sm font-semibold text-red-900">
                  Could not save payment
                </Text>
                <Text className="mt-0.5 text-xs leading-4 text-red-700">
                  {submitError}
                </Text>
              </View>
            </View>
          ) : null}

          <View className="rounded-3xl border border-neutral-200/80 bg-white p-5">
            <InputField
              label="Recipient Name"
              placeholder="e.g., Rahul Sharma"
              value={values.recipient}
              onChangeText={(text) => handleChange('recipient', text)}
              error={errors.recipient}
              autoCapitalize="words"
              returnKeyType="next"
              maxLength={MAX_RECIPIENT_LENGTH + 10}
              editable={!isLoading}
              testID="recipient-input"
            />

            <InputField
              label="Amount"
              placeholder="0.00"
              prefix="₹"
              value={values.amount}
              onChangeText={(text) => handleChange('amount', text)}
              error={errors.amount}
              keyboardType="decimal-pad"
              returnKeyType="next"
              helperText="Enter a positive amount (up to 2 decimal places)."
              editable={!isLoading}
              testID="amount-input"
            />

            <InputField
              label="Description"
              placeholder="e.g., Dinner payment"
              value={values.description}
              onChangeText={(text) => handleChange('description', text)}
              error={errors.description}
              multiline
              maxLength={MAX_DESCRIPTION_LENGTH + 20}
              characterCount={{
                current: values.description.trim().length,
                max: MAX_DESCRIPTION_LENGTH,
              }}
              editable={!isLoading}
              testID="description-input"
            />

            <View className="mt-2">
              <PrimaryButton
                title="Add Payment"
                onPress={handleSubmit}
                loading={isLoading}
                disabled={isLoading}
                iconName="checkmark-circle-outline"
                testID="submit-payment-button"
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    padding: 20,
    paddingBottom: 36,
  },
});
