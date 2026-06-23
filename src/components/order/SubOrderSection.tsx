import React from 'react';
import { View, StyleSheet } from 'react-native';
import { SubOrder } from '../../types';
import { colors, spacing, borderRadius, fontSizes } from '../../theme';
import { formatCurrency } from '../../utils/formatters';
import { OrderItemRow } from './OrderItemRow';
import { CustomText } from '../common/CustomText';

interface SubOrderSectionProps {
  subOrder: SubOrder;
  onCancelItem?: (itemId: string) => void;
}

export function SubOrderSection({ subOrder, onCancelItem }: SubOrderSectionProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.vendorDot} />
        <CustomText variant="h2" style={styles.vendorName}>{subOrder.vendorName}</CustomText>
        <CustomText variant="h2" style={styles.total}>{formatCurrency(subOrder.total)}</CustomText>
      </View>

      {subOrder.items.map(item => (
        <OrderItemRow
          key={item.id}
          item={item}
          onCancel={onCancelItem ? () => onCancelItem(item.id) : undefined}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.sm,
  },
  vendorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
  },
  vendorName: {
    fontSize: fontSizes.base,
    color: colors.textPrimary,
    flex: 1,
  },
  total: {
    fontSize: fontSizes.base,
    color: colors.primary,
  },
});
