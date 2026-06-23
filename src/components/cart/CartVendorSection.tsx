import React from 'react';
import { View, StyleSheet } from 'react-native';
import { CartVendorGroup } from '../../types';
import { colors, spacing, borderRadius, fontSizes } from '../../theme';
import { formatCurrency } from '../../utils/formatters';
import { CartItemRow } from './CartItemRow';
import { CustomText } from '../common/CustomText';

interface CartVendorSectionProps {
  group: CartVendorGroup;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onOfferExpire: () => void;
}

export const CartVendorSection = React.memo(function CartVendorSection({ group, onUpdateQuantity, onRemoveItem, onOfferExpire }: CartVendorSectionProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.vendorDot} />
        <CustomText variant="h2" style={styles.vendorName}>{group.vendorName}</CustomText>
        <CustomText variant="captionMedium" style={styles.vendorSubtotal}>{formatCurrency(group.subtotal)}</CustomText>
      </View>
      {group.items.map(item => (
        <CartItemRow
          key={item.productId}
          item={item}
          onUpdateQuantity={(qty) => onUpdateQuantity(item.productId, qty)}
          onRemove={() => onRemoveItem(item.productId)}
          onOfferExpire={onOfferExpire}
        />
      ))}
      {group.discountTotal > 0 && (
        <View style={styles.discountRow}>
          <CustomText variant="caption" style={styles.discountLabel}>Product discounts</CustomText>
          <CustomText variant="captionMedium" style={styles.discountValue}>-{formatCurrency(group.discountTotal)}</CustomText>
        </View>
      )}
    </View>
  );
});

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
    paddingBottom: spacing.sm,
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
  vendorSubtotal: {
    fontSize: fontSizes.base,
    color: colors.textSecondary,
  },
  discountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.success + '10',
  },
  discountLabel: {
    color: colors.success,
  },
  discountValue: {
    color: colors.success,
  },
});
