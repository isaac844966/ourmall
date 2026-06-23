import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { colors, spacing, borderRadius, fontSizes } from '../../theme';
import { CustomText } from '../common/CustomText';

interface QuantitySelectorProps {
  quantity: number;
  maxQuantity?: number;
  onChange: (quantity: number) => void;
}

export function QuantitySelector({ quantity, maxQuantity, onChange }: QuantitySelectorProps) {
  return (
    <View style={styles.container}>
      <Pressable
        style={[styles.button, quantity <= 1 && styles.buttonDisabled]}
        onPress={() => onChange(Math.max(1, quantity - 1))}
        disabled={quantity <= 1}
      >
        <CustomText variant="h2" style={[styles.buttonText, quantity <= 1 && styles.buttonTextDisabled]}>-</CustomText>
      </Pressable>
      <CustomText variant="bodyMedium" style={styles.value}>{quantity}</CustomText>
      <Pressable
        style={[styles.button, maxQuantity !== undefined && quantity >= maxQuantity && styles.buttonDisabled]}
        onPress={() => onChange(quantity + 1)}
        disabled={maxQuantity !== undefined && quantity >= maxQuantity}
      >
        <CustomText variant="h2" style={[styles.buttonText, maxQuantity !== undefined && quantity >= maxQuantity && styles.buttonTextDisabled]}>+</CustomText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  button: {
    width: 32,
    height: 32,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  buttonText: {
    fontSize: fontSizes.xxl,
    color: colors.textPrimary,
  },
  buttonTextDisabled: {
    color: colors.textTertiary,
  },
  value: {
    fontSize: fontSizes.lg,
    color: colors.textPrimary,
    minWidth: 24,
    textAlign: 'center',
  },
});
