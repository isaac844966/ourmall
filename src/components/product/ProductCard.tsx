import React from 'react';
import { View, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { ProductWithVendor } from '../../types';
import { colors, spacing, borderRadius, fontSizes } from '../../theme';
import { getEffectivePrice, isOfferActive } from '../../utils/pricing';
import { PriceDisplay } from '../common/PriceDisplay';
import { CountdownTimer } from '../common/CountdownTimer';
import { Badge } from '../common/Badge';
import { getStockLabel } from '../../utils/formatters';
import { CustomText } from '../common/CustomText';

interface ProductCardProps {
  product: ProductWithVendor;
  onPress: () => void;
  onOfferExpire?: () => void;
}

export const ProductCard = React.memo(function ProductCard({ product, onPress, onOfferExpire }: ProductCardProps) {
  const { effectivePrice, isDiscounted } = getEffectivePrice(product);
  const stockInfo = getStockLabel(product.stock);
  const hasActiveOffer = isOfferActive(product.discount);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <Image source={{ uri: product.imageUrl }} style={styles.image} />
      <View style={styles.info}>
        <CustomText variant="label" style={styles.vendor}>{product.vendor.name}</CustomText>
        <CustomText variant="captionMedium" style={styles.name} numberOfLines={2}>{product.name}</CustomText>

        <PriceDisplay basePrice={product.basePrice} effectivePrice={effectivePrice} size="sm" />

        <View style={styles.row}>
          <Badge label={stockInfo.label} color={stockInfo.color} />
          {isDiscounted && product.discount && (
            <Badge
              label={product.discount.type === 'percentage' ? `-${product.discount.value}%` : `-\u20ac${product.discount.value}`}
              color="accent"
            />
          )}
        </View>

        {hasActiveOffer && product.discount && (
          <CountdownTimer expiresAt={product.discount.expiresAt} onExpire={onOfferExpire} />
        )}
      </View>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    overflow: 'hidden',
  },
  image: {
    width: 100,
    alignSelf: 'stretch',
    backgroundColor: colors.background,
  },
  info: {
    flex: 1,
    padding: spacing.md,
    gap: 4,
  },
  vendor: {
    color: colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  name: {
    fontSize: fontSizes.base,
    color: colors.textPrimary,
    marginBottom: 2,
  },
  row: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 2,
  },
});
