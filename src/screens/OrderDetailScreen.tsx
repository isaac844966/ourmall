import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { useOrderDetail } from '../hooks/useOrderDetail';
import { colors, fonts, spacing, borderRadius, fontSizes, commonStyles } from '../theme';
import { CustomText } from '../components/common/CustomText';
import { formatCurrency, formatDate } from '../utils/formatters';
import { SubOrderSection } from '../components/order/SubOrderSection';
import { StatusBadge } from '../components/order/StatusBadge';
import { Button } from '../components/common/Button';
import { OrderDetailSkeleton } from '../components/order/OrderDetailSkeleton';
import { ErrorState } from '../components/common/ErrorState';
import { ScreenHeader } from '../components/common/ScreenHeader';

export function OrderDetailScreen() {
  const {
    order,
    isLoading,
    error,
    orderId,
    hasActiveCancellableItems,
    handleCancelItem,
    handleCancelOrder,
    fetchOrderById,
  } = useOrderDetail();

  if (isLoading && !order) return <OrderDetailSkeleton />;
  if (error && !order) return <ErrorState message={error} onRetry={() => fetchOrderById(orderId)} />;
  if (!order) return <ErrorState message="Order not found" />;

  return (
    <View style={styles.container}>
      <ScreenHeader title="Order Details" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <CustomText variant="h2">{order.id}</CustomText>
            <StatusBadge status={order.status} size="md" />
          </View>
          <CustomText variant="caption" style={styles.date}>{formatDate(order.createdAt)}</CustomText>
        </View>

        {order.subOrders.map(subOrder => (
          <SubOrderSection
            key={subOrder.id}
            subOrder={subOrder}
            onCancelItem={(itemId) => handleCancelItem(subOrder.id, itemId)}
          />
        ))}

        <View style={styles.totals}>
          <CustomText variant="h3" style={styles.totalsTitle}>Order Totals</CustomText>

          <View style={styles.totalRow}>
            <CustomText variant="body" style={styles.totalLabel}>Subtotal</CustomText>
            <CustomText variant="bodyMedium" style={styles.totalValue}>{formatCurrency(order.subtotal)}</CustomText>
          </View>

          {order.totalDiscount > 0 && (
            <View style={styles.totalRow}>
              <CustomText variant="body" style={styles.discountLabel}>Product Discounts</CustomText>
              <CustomText variant="bodyMedium" style={styles.discountValue}>-{formatCurrency(order.totalDiscount)}</CustomText>
            </View>
          )}

          {order.cartDiscount > 0 && (
            <View style={styles.totalRow}>
              <CustomText variant="body" style={styles.discountLabel}>Cart Discount</CustomText>
              <CustomText variant="bodyMedium" style={styles.discountValue}>-{formatCurrency(order.cartDiscount)}</CustomText>
            </View>
          )}

          <View style={styles.divider} />

          <View style={styles.totalRow}>
            <CustomText variant="h3" style={styles.grandTotalLabel}>Grand Total</CustomText>
            <CustomText variant="h3" style={styles.grandTotalValue}>{formatCurrency(order.grandTotal)}</CustomText>
          </View>

          {order.refundedAmount > 0 && (
            <View style={styles.totalRow}>
              <CustomText variant="bodyMedium" style={styles.refundLabel}>Refunded</CustomText>
              <CustomText variant="bodyMedium" style={styles.refundValue}>{formatCurrency(order.refundedAmount)}</CustomText>
            </View>
          )}
        </View>

        {hasActiveCancellableItems && (
          <View style={styles.cancelSection}>
            <Button
              title="Cancel Entire Order"
              variant="danger"
              onPress={handleCancelOrder}
              loading={isLoading}
            />
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: commonStyles.screenContainer,
  content: {
    paddingVertical: spacing.lg,
    paddingBottom: 40,
  },
  header: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  date: {
    color: colors.textTertiary,
  },
  totals: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    marginHorizontal: spacing.lg,
    padding: spacing.lg,
  },
  totalsTitle: {
    fontFamily: fonts.bold,
    fontSize: fontSizes.lg,
    marginBottom: spacing.md,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  totalLabel: {
    fontSize: fontSizes.base,
    color: colors.textSecondary,
  },
  totalValue: {
    fontSize: fontSizes.base,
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
  grandTotalLabel: {
    fontFamily: fonts.bold,
  },
  grandTotalValue: {
    fontFamily: fonts.bold,
    color: colors.primary,
  },
  refundLabel: {
    fontSize: fontSizes.base,
    color: colors.success,
  },
  refundValue: {
    fontFamily: fonts.bold,
    fontSize: fontSizes.base,
    color: colors.success,
  },
  cancelSection: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
  },
});
