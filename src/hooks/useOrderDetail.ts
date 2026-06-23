import { useEffect } from 'react';
import { Alert } from 'react-native';
import { useRoute, RouteProp } from '@react-navigation/native';
import { useOrderStore } from '../stores/useOrderStore';
import { RootStackParamList } from '../navigation/RootNavigator';

type RouteType = RouteProp<RootStackParamList, 'OrderDetail'>;

export function useOrderDetail() {
  const route = useRoute<RouteType>();
  const { orderId } = route.params;
  const { currentOrder, isLoading, error, fetchOrderById, cancelOrder, cancelItem } = useOrderStore();

  useEffect(() => {
    fetchOrderById(orderId);
  }, [orderId]);

  const handleCancelItem = (subOrderId: string, itemId: string) => {
    Alert.alert('Cancel Item', 'Are you sure you want to cancel this item?', [
      { text: 'No' },
      {
        text: 'Yes, Cancel',
        style: 'destructive',
        onPress: async () => {
          try {
            await cancelItem(orderId, subOrderId, itemId);
            Alert.alert('Item Cancelled', 'The item has been cancelled and refund processed.');
          } catch (e: any) {
            Alert.alert('Error', e.message);
          }
        },
      },
    ]);
  };

  const handleCancelOrder = () => {
    Alert.alert('Cancel Order', 'Are you sure you want to cancel the entire order?', [
      { text: 'No' },
      {
        text: 'Yes, Cancel All',
        style: 'destructive',
        onPress: async () => {
          try {
            await cancelOrder(orderId);
            Alert.alert('Order Cancelled', 'Your order has been cancelled and refund processed.');
          } catch (e: any) {
            Alert.alert('Error', e.message);
          }
        },
      },
    ]);
  };

  const order = currentOrder;
  const hasActiveCancellableItems = order?.subOrders.some(so =>
    so.items.some(i => i.status === 'pending' || i.status === 'confirmed'),
  ) ?? false;

  return {
    order,
    isLoading,
    error,
    orderId,
    hasActiveCancellableItems,
    handleCancelItem,
    handleCancelOrder,
    fetchOrderById,
  };
}
