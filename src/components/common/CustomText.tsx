import React from 'react';
import { Text , TextProps , StyleSheet } from 'react-native';
import { colors, fonts, fontSizes } from '../../theme';

type Variant =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'body'
  | 'bodyMedium'
  | 'caption'
  | 'captionMedium'
  | 'small'
  | 'label';

interface CustomTextProps extends TextProps {
  variant?: Variant;
  color?: string;
  align?: 'left' | 'center' | 'right';
}

const variantStyles = StyleSheet.create({
  h1: { fontFamily: fonts.bold, fontSize: fontSizes.h1, lineHeight: 34, color: colors.textPrimary },
  h2: { fontFamily: fonts.bold, fontSize: fontSizes.h2, lineHeight: 28, color: colors.textPrimary },
  h3: { fontFamily: fonts.medium, fontSize: fontSizes.xxl, lineHeight: 24, color: colors.textPrimary },
  body: { fontFamily: fonts.light, fontSize: fontSizes.body, lineHeight: 22, color: colors.textPrimary },
  bodyMedium: { fontFamily: fonts.medium, fontSize: fontSizes.body, lineHeight: 22, color: colors.textPrimary },
  caption: { fontFamily: fonts.light, fontSize: fontSizes.md, lineHeight: 18, color: colors.textSecondary },
  captionMedium: { fontFamily: fonts.medium, fontSize: fontSizes.md, lineHeight: 18, color: colors.textSecondary },
  small: { fontFamily: fonts.light, fontSize: fontSizes.xs, lineHeight: 16, color: colors.textTertiary },
  label: { fontFamily: fonts.medium, fontSize: fontSizes.xs, lineHeight: 16, color: colors.textSecondary },
});

export function CustomText({ variant = 'body', color, align, style, ...props }: CustomTextProps) {
  return (
    <Text
      style={[
        variantStyles[variant],
        color ? { color } : undefined,
        align ? { textAlign: align } : undefined,
        style,
      ]}
      {...props}
    />
  );
}
