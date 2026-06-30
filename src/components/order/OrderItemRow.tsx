import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { OrderItem } from '../../types';
import { colors, spacing, borderRadius, fontSizes } from '../../theme';
import { formatCurrency } from '../../utils/formatters';
import { StatusBadge } from './StatusBadge';
import { Button } from '../common/Button';
import { CustomText } from '../common/CustomText';

interface OrderItemRowProps {
  item: OrderItem;
  onCancel?: () => void;
}

export function OrderItemRow({ item, onCancel }: OrderItemRowProps) {
  const canCancel = item.status === 'pending' || item.status === 'confirmed';

  return (
    <View style={styles.container}>
      <Image source={{ uri: item.imageUrl }} style={styles.image} />
      <View style={styles.info}>
        <View style={styles.header}>
          <CustomText variant="captionMedium" style={styles.name} numberOfLines={1}>{item.productName}</CustomText>
          <StatusBadge status={item.status} />
        </View>

        <CustomText variant="caption" style={styles.details}>
          {item.quantity} x {formatCurrency(item.unitPrice)}
        </CustomText>

        {item.discount > 0 && (
          <CustomText variant="caption" style={styles.discount}>Discount: -{formatCurrency(item.discount)}</CustomText>
        )}

        <View style={styles.footer}>
          <CustomText variant="h2" style={styles.total}>{formatCurrency(item.paidAmount ?? item.total)}</CustomText>
          {canCancel && onCancel && (
            <Button title="Cancel" variant="danger" size="sm" onPress={onCancel} />
          )}
        </View>

        {item.status === 'cancelled' && item.refundAmount !== undefined && (
          <CustomText variant="captionMedium" style={styles.refund}>Refund: {formatCurrency(item.refundAmount)}</CustomText>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: spacing.md,
    gap: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  image: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.background,
  },
  info: {
    flex: 1,
    gap: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontSize: fontSizes.base,
    color: colors.textPrimary,
    flex: 1,
    marginRight: spacing.sm,
  },
  details: {
    color: colors.textSecondary,
  },
  discount: {
    fontSize: fontSizes.sm,
    color: colors.success,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 2,
  },
  total: {
    fontSize: fontSizes.body,
    color: colors.textPrimary,
  },
  refund: {
    fontSize: fontSizes.sm,
    color: colors.success,
  },
});
