import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts, fontSizes, spacing } from '../../theme';
import { CustomText } from './CustomText';
import { HeaderBackButton } from './HeaderBackButton';

interface ScreenHeaderProps {
  title: string;
  showBack?: boolean;
  onBack?: () => void;
  right?: React.ReactNode;
}

export function ScreenHeader({ title, showBack = true, onBack, right }: ScreenHeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top + spacing.sm }]}>
      <View style={styles.row}>
        {showBack ? <HeaderBackButton onPress={onBack} /> : <View style={styles.placeholder} />}
        <CustomText variant="h2" style={styles.title} numberOfLines={1}>{title}</CustomText>
        {right ?? <View style={styles.placeholder} />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
  },
  title: {
    flex: 1,
    fontSize: fontSizes.xxl,
    textAlign: 'center',
  },
  placeholder: {
    width: 32,
  },
});
