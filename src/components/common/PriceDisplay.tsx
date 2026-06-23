import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors, fontSizes } from '../../theme';
import { CustomText } from './CustomText';
import { formatCurrency } from '../../utils/formatters';

interface PriceDisplayProps {
  basePrice: number;
  effectivePrice: number;
  size?: 'sm' | 'md' | 'lg';
}

export function PriceDisplay({ basePrice, effectivePrice, size = 'md' }: PriceDisplayProps) {
  const isDiscounted = effectivePrice < basePrice;
  const fontSize = size === 'sm' ? fontSizes.md : size === 'lg' ? fontSizes.h2 : fontSizes.lg;
  const oldSize = size === 'sm' ? fontSizes.xs : size === 'lg' ? fontSizes.lg : fontSizes.md;

  return (
    <View style={styles.container}>
      <CustomText variant="h2" style={[styles.price, { fontSize, color: isDiscounted ? colors.accent : colors.textPrimary }]}>
        {formatCurrency(effectivePrice)}
      </CustomText>
      {isDiscounted && (
        <CustomText variant="caption" style={[styles.original, { fontSize: oldSize }]}>
          {formatCurrency(basePrice)}
        </CustomText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
  },
  price: {},
  original: {
    color: colors.textTertiary,
    textDecorationLine: 'line-through',
  },
});
