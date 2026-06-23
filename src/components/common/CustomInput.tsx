import React from 'react';
import { TextInput, TextInputProps, StyleSheet } from 'react-native';
import { colors, fonts, spacing, borderRadius, fontSizes } from '../../theme';

interface CustomInputProps extends TextInputProps {
  size?: 'sm' | 'md';
}

export function CustomInput({ size = 'md', style, ...props }: CustomInputProps) {
  return (
    <TextInput
      placeholderTextColor={colors.textTertiary}
      style={[styles.input, size === 'sm' && styles.inputSm, style]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    height: 40,
    backgroundColor: colors.background,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    fontFamily: fonts.light,
    fontSize: fontSizes.base,
    color: colors.textPrimary,
  },
  inputSm: {
    height: 36,
    fontSize: fontSizes.md,
  },
});
