import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors, spacing, fontSizes } from '../../theme';
import { CustomText } from './CustomText';
import { Button } from './Button';

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <View style={styles.container}>
      <CustomText variant="h1" style={styles.icon}>!</CustomText>
      <CustomText variant="body" style={styles.message}>{message}</CustomText>
      {onRetry && <Button title="Try Again" onPress={onRetry} variant="outline" size="sm" />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xxxl,
  },
  icon: {
    fontSize: fontSizes.display,
    color: colors.error,
    marginBottom: spacing.md,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.error + '15',
    textAlign: 'center',
    lineHeight: 60,
  },
  message: {
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
});
