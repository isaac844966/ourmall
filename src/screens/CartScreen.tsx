import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { useCart } from '../hooks/useCart';
import { colors, spacing, fontSizes, commonStyles } from '../theme';
import { CustomText } from '../components/common/CustomText';
import { CartVendorSection } from '../components/cart/CartVendorSection';
import { CartSummaryView } from '../components/cart/CartSummaryView';
import { Button } from '../components/common/Button';
import { EmptyState } from '../components/common/EmptyState';

export function CartScreen() {
  const {
    items,
    vendorGroups,
    summary,
    isLoading,
    updateQuantity,
    removeItem,
    refreshPrices,
    handleCheckout,
  } = useCart();

  if (items.length === 0) {
    return (
      <View style={styles.container}>
        <EmptyState icon="cart-outline" title="Your cart is empty" subtitle="Browse products and add items to your cart" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={vendorGroups}
        keyExtractor={g => g.vendorId}
        renderItem={({ item: group }) => (
          <CartVendorSection
            group={group}
            onUpdateQuantity={updateQuantity}
            onRemoveItem={removeItem}
            onOfferExpire={refreshPrices}
          />
        )}
        contentContainerStyle={styles.list}
        ListFooterComponent={
          <View style={styles.footer}>
            <CartSummaryView summary={summary} />
            {summary.cartDiscountLabel && summary.cartDiscountAmount === 0 && (
              <CustomText variant="caption" style={styles.hint}>
                Spend more to unlock cart discounts!
              </CustomText>
            )}
          </View>
        }
      />
      <View style={styles.checkoutBar}>
        <View>
          <CustomText variant="h2" style={styles.checkoutTotal}>{'\u20ac'}{summary.grandTotal.toFixed(2)}</CustomText>
          <CustomText variant="caption">{summary.itemCount} items</CustomText>
        </View>
        <Button
          title="Checkout"
          onPress={handleCheckout}
          loading={isLoading}
          style={{ flex: 1, marginLeft: spacing.lg }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: commonStyles.screenContainer,
  list: {
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
  },
  footer: {
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  hint: {
    color: colors.accent,
    textAlign: 'center',
    paddingHorizontal: spacing.lg,
  },
  checkoutBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.lg,
    paddingBottom: 30,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  checkoutTotal: {
    fontSize: fontSizes.title,
  },
});
