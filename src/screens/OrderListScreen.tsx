import React, { useCallback } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useOrderStore } from '../stores/useOrderStore';
import {  spacing, commonStyles } from '../theme';
import { OrderCard } from '../components/order/OrderCard';
import { EmptyState } from '../components/common/EmptyState';
import { OrderListSkeleton } from '../components/order/OrderListSkeleton';
import { ErrorState } from '../components/common/ErrorState';
import { RootStackParamList } from '../navigation/RootNavigator';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function OrderListScreen() {
  const navigation = useNavigation<Nav>();
  const { orders, isLoading, error, fetchOrders } = useOrderStore();

  useFocusEffect(
    useCallback(() => {
      fetchOrders();
    }, [])
  );

  if (isLoading && orders.length === 0) return <OrderListSkeleton />;
  if (error && orders.length === 0) return <ErrorState message={error} onRetry={fetchOrders} />;

  return (
    <View style={styles.container}>
      <FlatList
        data={orders}
        keyExtractor={o => o.id}
        renderItem={({ item }) => (
          <OrderCard
            order={item}
            onPress={() => navigation.navigate('OrderDetail', { orderId: item.id })}
          />
        )}
        contentContainerStyle={[styles.list, orders.length === 0 && { flexGrow: 1 }]}
        refreshing={isLoading}
        onRefresh={fetchOrders}
        removeClippedSubviews
        maxToRenderPerBatch={6}
        windowSize={5}
        initialNumToRender={6}
        ListEmptyComponent={
          <EmptyState icon="receipt-outline" title="No orders yet" subtitle="Your orders will appear here" />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: commonStyles.screenContainer,
  list: {
    paddingTop: spacing.md,
    paddingBottom: spacing.xxxl,
  },
});
