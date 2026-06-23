import React from 'react';
import { View, Image, ScrollView, StyleSheet } from 'react-native';
import { useProductDetail } from '../hooks/useProductDetail';
import { formatCurrency } from '../utils/formatters';
import { colors, spacing, borderRadius, commonStyles } from '../theme';
import { CustomText } from '../components/common/CustomText';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { PriceDisplay } from '../components/common/PriceDisplay';
import { CountdownTimer } from '../components/common/CountdownTimer';
import { ScreenHeader } from '../components/common/ScreenHeader';
import { ProductDetailSkeleton } from '../components/product/ProductDetailSkeleton';
import { ErrorState } from '../components/common/ErrorState';
import { QuantitySelector } from '../components/cart/QuantitySelector';

export function ProductDetailScreen() {
  const {
    product,
    loading,
    error,
    quantity,
    setQuantity,
    addingToCart,
    load,
    handleAddToCart,
    priceInfo,
    stockInfo,
    hasActiveOffer,
    isOutOfStock,
  } = useProductDetail();

  if (loading) return <ProductDetailSkeleton />;
  if (error || !product || !priceInfo || !stockInfo) {
    return <ErrorState message={error ?? 'Product not found'} onRetry={load} />;
  }

  return (
    <View style={styles.container}>
      <ScreenHeader title="Product" />
      <ScrollView contentContainerStyle={styles.content}>
        <Image source={{ uri: product.imageUrl }} style={styles.image} />

        <View style={styles.body}>
          <View style={styles.vendorRow}>
            <Badge label={product.vendor.name} color="primary" size="md" />
            <Badge label={product.category.name} color="gray" size="md" />
          </View>

          <CustomText variant="h2">{product.name}</CustomText>

          <PriceDisplay basePrice={product.basePrice} effectivePrice={priceInfo.effectivePrice} size="lg" />

          {priceInfo.isDiscounted && (
            <CustomText variant="captionMedium" style={styles.savings}>You save {formatCurrency(priceInfo.savings)}</CustomText>
          )}

          {hasActiveOffer && product.discount && (
            <CountdownTimer expiresAt={product.discount.expiresAt} onExpire={load} />
          )}

          <Badge label={stockInfo.label} color={stockInfo.color} size="md" />

          <CustomText variant="body" style={styles.description}>{product.description}</CustomText>

          {!isOutOfStock && (
            <View style={styles.addSection}>
              <QuantitySelector quantity={quantity} maxQuantity={product.stock} onChange={setQuantity} />
              <Button
                title={`Add to Cart - ${formatCurrency(priceInfo.effectivePrice * quantity)}`}
                onPress={handleAddToCart}
                loading={addingToCart}
                variant="secondary"
              />
            </View>
          )}

          {isOutOfStock && (
            <View style={styles.outOfStock}>
              <CustomText variant="bodyMedium" style={styles.outOfStockText}>This product is currently out of stock</CustomText>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: commonStyles.screenContainer,
  content: {
    paddingBottom: 40,
  },
  image: {
    width: '100%',
    height: 300,
    backgroundColor: colors.border,
  },
  body: {
    padding: spacing.xl,
    gap: spacing.md,
  },
  vendorRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  savings: {
    color: colors.success,
  },
  description: {
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },
  addSection: {
    gap: spacing.lg,
    marginTop: spacing.lg,
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  outOfStock: {
    backgroundColor: colors.error + '10',
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    marginTop: spacing.lg,
  },
  outOfStockText: {
    color: colors.error,
    textAlign: 'center',
  },
});
