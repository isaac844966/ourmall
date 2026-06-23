import { useEffect, useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCartStore } from '../stores/useCartStore';
import { groupCartByVendor, calculateCartSummary } from '../utils/pricing';
import { RootStackParamList } from '../navigation/RootNavigator';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function useCart() {
  const navigation = useNavigation<Nav>();
  const { items, updateQuantity, removeItem, refreshPrices, isLoading } = useCartStore();

  useEffect(() => {
    refreshPrices();
    const interval = setInterval(refreshPrices, 15000);
    return () => clearInterval(interval);
  }, []);

  const vendorGroups = groupCartByVendor(items);
  const summary = calculateCartSummary(items);

  const handleCheckout = useCallback(() => {
    if (items.length === 0) return;
    navigation.navigate('Checkout');
  }, [items, navigation]);

  return {
    items,
    vendorGroups,
    summary,
    isLoading,
    updateQuantity,
    removeItem,
    refreshPrices,
    handleCheckout,
  };
}
