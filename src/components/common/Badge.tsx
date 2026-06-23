import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors, borderRadius, spacing } from '../../theme';
import { CustomText } from './CustomText';

interface BadgeProps {
  label: string;
  color?: 'primary' | 'accent' | 'success' | 'warning' | 'error' | 'gray';
  size?: 'sm' | 'md';
}

const colorMap = {
  primary: { bg: colors.primary + '20', text: colors.primary },
  accent: { bg: colors.accent + '20', text: colors.accent },
  success: { bg: colors.green + '20', text: colors.green },
  warning: { bg: colors.yellow + '30', text: colors.gray },
  error: { bg: colors.error + '20', text: colors.error },
  gray: { bg: colors.border, text: colors.textSecondary },
};

export function Badge({ label, color = 'primary', size = 'sm' }: BadgeProps) {
  const c = colorMap[color];
  return (
    <View style={[styles.container, { backgroundColor: c.bg, paddingVertical: size === 'sm' ? 2 : 4 }]}>
      <CustomText variant={size === 'sm' ? 'label' : 'captionMedium'} style={[styles.text, { color: c.text }]}>{label}</CustomText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.sm,
    paddingHorizontal: spacing.sm,
    alignSelf: 'flex-start',
  },
  text: {},
});
