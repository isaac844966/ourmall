import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors, spacing, borderRadius, fontSizes } from '../../theme';
import { CustomText } from './CustomText';
import { useCountdown } from '../../hooks/useCountdown';

interface CountdownTimerProps {
  expiresAt: number;
  onExpire?: () => void;
  compact?: boolean;
}

export function CountdownTimer({ expiresAt, onExpire, compact = false }: CountdownTimerProps) {
  const { hours, minutes, seconds, isExpired } = useCountdown(expiresAt, onExpire);

  if (isExpired) return null;

  const pad = (n: number) => n.toString().padStart(2, '0');
  const timeStr = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  const isUrgent = hours === 0 && minutes < 30;

  if (compact) {
    return (
      <CustomText variant="label" style={[styles.compactText, isUrgent && styles.urgentText]}>
        {timeStr}
      </CustomText>
    );
  }

  return (
    <View style={[styles.container, isUrgent && styles.urgentContainer]}>
      <CustomText variant="small" style={[styles.label, isUrgent && styles.urgentText]}>Offer ends in</CustomText>
      <CustomText variant="label" style={[styles.timer, isUrgent && styles.urgentText]}>{timeStr}</CustomText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.accent + '15',
    borderRadius: borderRadius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    gap: 4,
  },
  urgentContainer: {
    backgroundColor: colors.error + '15',
  },
  label: {
    color: colors.accent,
  },
  timer: {
    fontSize: fontSizes.sm,
    color: colors.accent,
  },
  urgentText: {
    color: colors.error,
  },
  compactText: {
    color: colors.accent,
  },
});
