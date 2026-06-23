import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCartStore } from '../stores/useCartStore';
import { useOrderStore } from '../stores/useOrderStore';
import { groupCartByVendor, calculateCartSummary } from '../utils/pricing';
import { validateCartForCheckout, ValidationIssue } from '../utils/validation';
import { RootStackParamList } from '../navigation/RootNavigator';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function useCheckout() {
  const navigation = useNavigation<Nav>();
  const { items, refreshPrices } = useCartStore();
  const { createOrder, isLoading } = useOrderStore();
  const [issues, setIssues] = useState<ValidationIssue[]>([]);

  useEffect(() => {
    refreshPrices().then(() => {
      const validationIssues = validateCartForCheckout(useCartStore.getState().items);
      setIssues(validationIssues);
    });
  }, []);

  const vendorGroups = groupCartByVendor(items);
  const summary = calculateCartSummary(items);
  const hasBlockingIssues = issues.some(i => i.type === 'out_of_stock' || i.type === 'insufficient_stock');

  const handlePlaceOrder = async () => {
    try {
      const order = await createOrder();
      navigation.reset({
        index: 0,
        routes: [
          { name: 'MainTabs' },
          { name: 'OrderConfirmation', params: { orderId: order.id } },
        ],
      });
    } catch (e: any) {
      Alert.alert('Order Failed', e.message, [{ text: 'OK' }]);
    }
  };

  return {
    items,
    issues,
    vendorGroups,
    summary,
    hasBlockingIssues,
    isLoading,
    handlePlaceOrder,
  };
}
