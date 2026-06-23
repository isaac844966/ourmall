import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { useCheckout } from '../hooks/useCheckout';
import { colors, fonts, spacing, borderRadius, fontSizes, commonStyles } from '../theme';
import { CustomText } from '../components/common/CustomText';
import { ScreenHeader } from '../components/common/ScreenHeader';
import { CartSummaryView } from '../components/cart/CartSummaryView';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { formatCurrency } from '../utils/formatters';

export function CheckoutScreen() {
  const {
    items,
    issues,
    vendorGroups,
    summary,
    hasBlockingIssues,
    isLoading,
    handlePlaceOrder,
  } = useCheckout();

  return (
    <View style={styles.container}>
      <ScreenHeader title="Checkout" />
      <ScrollView contentContainerStyle={styles.content}>

        {issues.length > 0 && (
          <View style={styles.issuesBox}>
            <CustomText variant="bodyMedium" style={styles.issuesTitle}>
              {hasBlockingIssues ? 'Issues Found' : 'Notices'}
            </CustomText>
            {issues.map((issue, idx) => (
              <View key={idx} style={styles.issueRow}>
                <Badge
                  label={issue.type === 'out_of_stock' || issue.type === 'insufficient_stock' ? 'Error' : 'Warning'}
                  color={issue.type === 'out_of_stock' || issue.type === 'insufficient_stock' ? 'error' : 'warning'}
                />
                <CustomText variant="caption" style={styles.issueText}>{issue.message}</CustomText>
              </View>
            ))}
          </View>
        )}

        {vendorGroups.map(group => (
          <View key={group.vendorId} style={styles.vendorGroup}>
            <CustomText variant="captionMedium" style={styles.vendorName}>{group.vendorName}</CustomText>
            {group.items.map(item => (
              <View key={item.productId} style={styles.itemRow}>
                <CustomText variant="body" style={styles.itemName} numberOfLines={1}>{item.name}</CustomText>
                <CustomText variant="captionMedium" style={styles.itemQty}>x{item.quantity}</CustomText>
                <CustomText variant="bodyMedium" style={styles.itemPrice}>{formatCurrency(item.unitPrice * item.quantity)}</CustomText>
              </View>
            ))}
          </View>
        ))}

        <CartSummaryView summary={summary} />
      </ScrollView>

      <View style={styles.bottomBar}>
        <Button
          title={`Place Order - ${formatCurrency(summary.grandTotal)}`}
          onPress={handlePlaceOrder}
          loading={isLoading}
          disabled={hasBlockingIssues || items.length === 0}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: commonStyles.screenContainer,
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxxl,
    gap: spacing.lg,
  },
  issuesBox: {
    backgroundColor: colors.warning + '15',
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  issuesTitle: {
    fontFamily: fonts.bold,
    fontSize: fontSizes.base,
    marginBottom: 4,
  },
  issueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  issueText: {
    flex: 1,
  },
  vendorGroup: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  vendorName: {
    fontFamily: fonts.bold,
    fontSize: fontSizes.base,
    color: colors.primary,
    marginBottom: 4,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  itemName: {
    fontSize: fontSizes.base,
    color: colors.textPrimary,
    flex: 1,
  },
  itemQty: {
    color: colors.textTertiary,
  },
  itemPrice: {
    fontSize: fontSizes.base,
    color: colors.textPrimary,
    minWidth: 60,
    textAlign: 'right',
  },
  bottomBar: {
    padding: spacing.lg,
    paddingBottom: 50,
  },
});
