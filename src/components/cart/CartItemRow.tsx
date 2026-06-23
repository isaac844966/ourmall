import React from 'react';
import { View, Image, StyleSheet, Pressable } from 'react-native';
import { CartItem } from '../../types';
import { colors, spacing, borderRadius, fontSizes } from '../../theme';
import { formatCurrency } from '../../utils/formatters';
import { isOfferActive } from '../../utils/pricing';
import { QuantitySelector } from './QuantitySelector';
import { CountdownTimer } from '../common/CountdownTimer';
import { getProductById } from '../../mock/store';
import { CustomText } from '../common/CustomText';

interface CartItemRowProps {
  item: CartItem;
  onUpdateQuantity: (quantity: number) => void;
  onRemove: () => void;
  onOfferExpire?: () => void;
}

export function CartItemRow({ item, onUpdateQuantity, onRemove, onOfferExpire }: CartItemRowProps) {
  const product = getProductById(item.productId);
  const maxQty = product?.stock ?? item.quantity;
  const lineTotal = item.unitPrice * item.quantity;
  const hasActiveOffer = isOfferActive(item.discount);

  return (
    <View style={styles.container}>
      <Image source={{ uri: item.imageUrl }} style={styles.image} />
      <View style={styles.info}>
        <View style={styles.header}>
          <CustomText variant="captionMedium" style={styles.name} numberOfLines={2}>{item.name}</CustomText>
          <Pressable onPress={onRemove} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <CustomText variant="h2" style={styles.remove}>X</CustomText>
          </Pressable>
        </View>

        <View style={styles.priceRow}>
          <CustomText variant="caption" style={styles.unitPrice}>{formatCurrency(item.unitPrice)} each</CustomText>
          {item.unitPrice < item.basePrice && (
            <CustomText variant="caption" style={styles.oldPrice}>{formatCurrency(item.basePrice)}</CustomText>
          )}
        </View>

        {hasActiveOffer && item.discount && (
          <CountdownTimer expiresAt={item.discount.expiresAt} onExpire={onOfferExpire} compact />
        )}

        <View style={styles.bottomRow}>
          <QuantitySelector quantity={item.quantity} maxQuantity={maxQty} onChange={onUpdateQuantity} />
          <CustomText variant="h2" style={styles.lineTotal}>{formatCurrency(lineTotal)}</CustomText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: spacing.md,
    gap: spacing.md,
  },
  image: {
    width: 72,
    height: 72,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.background,
  },
  info: {
    flex: 1,
    gap: 4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  name: {
    fontSize: fontSizes.base,
    color: colors.textPrimary,
    flex: 1,
    marginRight: spacing.sm,
  },
  remove: {
    fontSize: fontSizes.base,
    color: colors.textTertiary,
    padding: 2,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  unitPrice: {
    color: colors.textSecondary,
  },
  oldPrice: {
    fontSize: fontSizes.sm,
    color: colors.textTertiary,
    textDecorationLine: 'line-through',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  lineTotal: {
    fontSize: fontSizes.body,
    color: colors.textPrimary,
  },
});
