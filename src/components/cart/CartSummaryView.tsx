import React from 'react';
import { View, StyleSheet } from 'react-native';
import { CartSummary } from '../../types';
import { colors, spacing, borderRadius, fontSizes } from '../../theme';
import { formatCurrency } from '../../utils/formatters';
import { CustomText } from '../common/CustomText';

interface CartSummaryViewProps {
  summary: CartSummary;
}

export function CartSummaryView({ summary }: CartSummaryViewProps) {
  return (
    <View style={styles.container}>
      <CustomText variant="h2" style={styles.title}>Order Summary</CustomText>

      <View style={styles.row}>
        <CustomText variant="body" style={styles.label}>Subtotal ({summary.itemCount} items)</CustomText>
        <CustomText variant="captionMedium" style={styles.value}>{formatCurrency(summary.subtotal)}</CustomText>
      </View>

      {summary.productDiscountTotal > 0 && (
        <View style={styles.row}>
          <CustomText variant="body" style={styles.discountLabel}>Product discounts</CustomText>
          <CustomText variant="captionMedium" style={styles.discountValue}>-{formatCurrency(summary.productDiscountTotal)}</CustomText>
        </View>
      )}

      {summary.cartDiscountAmount > 0 && (
        <View style={styles.row}>
          <CustomText variant="body" style={styles.discountLabel}>{summary.cartDiscountLabel}</CustomText>
          <CustomText variant="captionMedium" style={styles.discountValue}>-{formatCurrency(summary.cartDiscountAmount)}</CustomText>
        </View>
      )}

      <View style={styles.divider} />

      <View style={styles.row}>
        <CustomText variant="h2" style={styles.totalLabel}>Total</CustomText>
        <CustomText variant="h2" style={styles.totalValue}>{formatCurrency(summary.grandTotal)}</CustomText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
  },
  title: {
    fontSize: fontSizes.lg,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  label: {
    fontSize: fontSizes.base,
    color: colors.textSecondary,
  },
  value: {
    fontSize: fontSizes.base,
    color: colors.textPrimary,
  },
  discountLabel: {
    fontSize: fontSizes.base,
    color: colors.success,
  },
  discountValue: {
    fontSize: fontSizes.base,
    color: colors.success,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.sm,
  },
  totalLabel: {
    fontSize: fontSizes.xxl,
    color: colors.textPrimary,
  },
  totalValue: {
    fontSize: fontSizes.xxl,
    color: colors.primary,
  },
});
