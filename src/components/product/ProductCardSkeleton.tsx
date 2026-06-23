import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { colors, spacing, borderRadius } from '../../theme';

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

function SkeletonCard() {
  return (
    <View style={styles.card}>
      <ShimmerBlock width={100} height={0} style={styles.image} />
      <View style={styles.info}>
        <ShimmerBlock width={60} height={10} />
        <ShimmerBlock width="90%" height={14} />
        <ShimmerBlock width="60%" height={14} />
        <ShimmerBlock width={80} height={16} />
        <View style={styles.row}>
          <ShimmerBlock width={60} height={20} />
          <ShimmerBlock width={40} height={20} />
        </View>
        <ShimmerBlock width={120} height={18} />
      </View>
    </View>
  );
}

export function ProductListSkeleton() {
  return (
    <View style={styles.container}>
      {[1, 2, 3, 4, 5, 6].map(i => (
        <SkeletonCard key={i} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: spacing.md,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    overflow: 'hidden',
  },
  image: {
    alignSelf: 'stretch',
    minHeight: 120,
    borderRadius: 0,
  },
  info: {
    flex: 1,
    padding: spacing.md,
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    gap: 6,
  },
});
