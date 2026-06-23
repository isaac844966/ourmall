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

function SkeletonItem() {
  return (
    <View style={styles.item}>
      <ShimmerBlock width={56} height={56} style={{ borderRadius: borderRadius.sm }} />
      <View style={styles.itemInfo}>
        <View style={styles.itemHeader}>
          <ShimmerBlock width="60%" height={14} />
          <ShimmerBlock width={60} height={20} style={{ borderRadius: borderRadius.sm }} />
        </View>
        <ShimmerBlock width={100} height={12} />
        <View style={styles.itemFooter}>
          <ShimmerBlock width={60} height={16} />
          <ShimmerBlock width={70} height={32} style={{ borderRadius: borderRadius.md }} />
        </View>
      </View>
    </View>
  );
}

function SkeletonSubOrder() {
  return (
    <View style={styles.subOrder}>
      <View style={styles.subOrderHeader}>
        <ShimmerBlock width={8} height={8} style={{ borderRadius: 4 }} />
        <ShimmerBlock width={100} height={14} />
        <ShimmerBlock width={60} height={14} />
      </View>
      <SkeletonItem />
      <SkeletonItem />
    </View>
  );
}

export function OrderDetailSkeleton() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <ShimmerBlock width={120} height={22} />
          <ShimmerBlock width={70} height={24} style={{ borderRadius: borderRadius.sm }} />
        </View>
        <ShimmerBlock width={160} height={12} style={{ marginTop: 6 }} />
      </View>

      <SkeletonSubOrder />
      <SkeletonSubOrder />

      <View style={styles.totals}>
        <ShimmerBlock width={100} height={16} style={{ marginBottom: spacing.md }} />
        <View style={styles.totalRow}>
          <ShimmerBlock width={80} height={14} />
          <ShimmerBlock width={60} height={14} />
        </View>
        <View style={styles.totalRow}>
          <ShimmerBlock width={100} height={14} />
          <ShimmerBlock width={50} height={14} />
        </View>
        <View style={styles.divider} />
        <View style={styles.totalRow}>
          <ShimmerBlock width={80} height={20} />
          <ShimmerBlock width={70} height={20} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: commonStyles.screenContainer,
  content: {
    paddingVertical: spacing.lg,
    paddingBottom: 40,
  },
  header: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  subOrder: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    overflow: 'hidden',
  },
  subOrderHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.sm,
  },
  item: {
    flexDirection: 'row',
    padding: spacing.md,
    gap: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  itemInfo: {
    flex: 1,
    gap: 6,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  totals: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    marginHorizontal: spacing.lg,
    padding: spacing.lg,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.sm,
  },
});
