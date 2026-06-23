import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Order } from '../../types';
import { colors, spacing, borderRadius, fontSizes } from '../../theme';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { StatusBadge } from './StatusBadge';
import { CustomText } from '../common/CustomText';

interface OrderCardProps {
  order: Order;
  onPress: () => void;
}

export const OrderCard = React.memo(function OrderCard({ order, onPress }: OrderCardProps) {
  const vendorCount = order.subOrders.length;
  const itemCount = order.subOrders.reduce((s, so) => s + so.items.length, 0);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.header}>
        <CustomText variant="h2" style={styles.orderId}>{order.id}</CustomText>
        <StatusBadge status={order.status} />
      </View>

      <CustomText variant="caption" style={styles.date}>{formatDate(order.createdAt)}</CustomText>

      <View style={styles.details}>
        <CustomText variant="caption" style={styles.detailText}>
          {vendorCount} vendor{vendorCount > 1 ? 's' : ''} - {itemCount} item{itemCount > 1 ? 's' : ''}
        </CustomText>
      </View>

      <View style={styles.footer}>
        <CustomText variant="captionMedium" style={styles.totalLabel}>Total</CustomText>
        <CustomText variant="h2" style={styles.totalValue}>{formatCurrency(order.grandTotal)}</CustomText>
      </View>

      {order.refundedAmount > 0 && (
        <CustomText variant="captionMedium" style={styles.refund}>Refunded: {formatCurrency(order.refundedAmount)}</CustomText>
      )}
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    padding: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  orderId: {
    fontSize: fontSizes.lg,
    color: colors.textPrimary,
  },
  date: {
    color: colors.textTertiary,
    marginBottom: spacing.sm,
  },
  details: {
    marginBottom: spacing.sm,
  },
  detailText: {
    color: colors.textSecondary,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
  },
  totalLabel: {
    fontSize: fontSizes.base,
    color: colors.textSecondary,
  },
  totalValue: {
    fontSize: fontSizes.lg,
    color: colors.primary,
  },
  refund: {
    color: colors.success,
    marginTop: 4,
    textAlign: 'right',
  },
});
