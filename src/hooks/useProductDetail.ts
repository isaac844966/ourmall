import { useState, useCallback, useEffect } from 'react';
import { Alert } from 'react-native';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ProductWithVendor } from '../types';
import { fetchProductById } from '../mock/api';
import { useCartStore } from '../stores/useCartStore';
import { getEffectivePrice, isOfferActive } from '../utils/pricing';
import { getStockLabel } from '../utils/formatters';
import { RootStackParamList } from '../navigation/RootNavigator';

type RouteType = RouteProp<RootStackParamList, 'ProductDetail'>;

export function useProductDetail() {
  const route = useRoute<RouteType>();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { productId } = route.params;

  const [product, setProduct] = useState<ProductWithVendor | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);
  const addItem = useCartStore(s => s.addItem);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const p = await fetchProductById(productId);
      if (!p) throw new Error('Product not found');
      setProduct(p);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [productId]);

  useEffect(() => { load(); }, [load]);

  const handleAddToCart = async () => {
    if (!product) return;
    setAddingToCart(true);
    try {
      await addItem(product.id, quantity);
      Alert.alert('Added to Cart', `${product.name} x${quantity} added to your cart`, [
        { text: 'Continue Shopping' },
        { text: 'View Cart', onPress: () => navigation.navigate('MainTabs', { screen: 'CartTab' }) },
      ]);
    } catch (e: any) {
      Alert.alert('Error', e.message);
    } finally {
      setAddingToCart(false);
    }
  };

  const priceInfo = product ? getEffectivePrice(product) : null;
  const stockInfo = product ? getStockLabel(product.stock) : null;
  const hasActiveOffer = product ? isOfferActive(product.discount) : false;
  const isOutOfStock = product ? product.stock === 0 : false;

  return {
    product,
    loading,
    error,
    quantity,
    setQuantity,
    addingToCart,
    load,
    handleAddToCart,
    priceInfo,
    stockInfo,
    hasActiveOffer,
    isOutOfStock,
  };
}
