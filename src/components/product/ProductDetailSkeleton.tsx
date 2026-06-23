import React, { useEffect, useRef } from 'react';
import { View, Animated, ScrollView, StyleSheet } from 'react-native';
import { colors, spacing, borderRadius, commonStyles } from '../../theme';

function ShimmerBlock({ width, height, style }: { width: number | string; height: number; style?: any }) {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 800, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.3, duration: 800, useNativeDriver: true }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, []);

  return (
    <Animated.View
      style={[
        { width: width as any, height, borderRadius: borderRadius.sm, backgroundColor: colors.border, opacity },
        style,
      ]}
    />
  );
}

export function ProductDetailSkeleton() {
  return (
    <ScrollView style={styles.container}>
      <ShimmerBlock width="100%" height={300} style={styles.image} />

      <View style={styles.body}>
        <View style={styles.badgeRow}>
          <ShimmerBlock width={80} height={24} style={styles.badge} />
          <ShimmerBlock width={70} height={24} style={styles.badge} />
        </View>

        <ShimmerBlock width="85%" height={22} />
        <ShimmerBlock width="60%" height={22} />

        <ShimmerBlock width={120} height={28} />

        <ShimmerBlock width={100} height={20} />

        <ShimmerBlock width={70} height={24} style={styles.badge} />

        <ShimmerBlock width="100%" height={14} style={{ marginTop: 8 }} />
        <ShimmerBlock width="100%" height={14} />
        <ShimmerBlock width="70%" height={14} />

        <View style={styles.addSection}>
          <ShimmerBlock width={120} height={36} />
          <ShimmerBlock width="100%" height={44} style={styles.button} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: commonStyles.screenContainer,
  image: {
    borderRadius: 0,
  },
  body: {
    padding: spacing.xl,
    gap: spacing.md,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  badge: {
    borderRadius: borderRadius.sm,
  },
  addSection: {
    gap: spacing.lg,
    marginTop: spacing.lg,
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  button: {
    borderRadius: borderRadius.md,
  },
});
