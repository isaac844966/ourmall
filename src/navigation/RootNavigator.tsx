import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { Logo } from '../components/common/Logo';
import { colors, fonts, fontSizes } from '../theme';
import { CustomText } from '../components/common/CustomText';
import { useCartStore } from '../stores/useCartStore';
import { ProductListScreen } from '../screens/ProductListScreen';
import { ProductDetailScreen } from '../screens/ProductDetailScreen';
import { CartScreen } from '../screens/CartScreen';
import { CheckoutScreen } from '../screens/CheckoutScreen';
import { OrderConfirmationScreen } from '../screens/OrderConfirmationScreen';
import { OrderListScreen } from '../screens/OrderListScreen';
import { OrderDetailScreen } from '../screens/OrderDetailScreen';

export type RootStackParamList = {
  MainTabs: { screen?: string } | undefined;
  ProductDetail: { productId: string };
  Checkout: undefined;
  OrderConfirmation: { orderId: string };
  OrderDetail: { orderId: string };
};

export type TabParamList = {
  ShopTab: undefined;
  CartTab: undefined;
  OrdersTab: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

function TabIcon({ iconName, label, focused }: { iconName: keyof typeof Ionicons.glyphMap; label: string; focused: boolean }) {
  return (
    <View style={tabStyles.icon}>
      <Ionicons name={iconName} size={24} color={focused ? colors.primary : colors.textTertiary} />
      <CustomText variant="label" numberOfLines={1} style={[tabStyles.label, focused && tabStyles.labelActive]}>{label}</CustomText>
    </View>
  );
}

function CartTabIcon({ focused }: { focused: boolean }) {
  const itemCount = useCartStore(s => s.items.reduce((sum, i) => sum + i.quantity, 0));
  return (
    <View style={tabStyles.icon}>
      <View>
        <Ionicons name={focused ? 'cart' : 'cart-outline'} size={24} color={focused ? colors.primary : colors.textTertiary} />
        {itemCount > 0 && (
          <View style={tabStyles.badge}>
            <CustomText style={tabStyles.badgeText}>{itemCount > 9 ? '9+' : itemCount}</CustomText>
          </View>
        )}
      </View>
      <CustomText variant="label" style={[tabStyles.label, focused && tabStyles.labelActive]}>Cart</CustomText>
    </View>
  );
}

function MainTabs() {
  const insets = useSafeAreaInsets();
  const tabBarHeight = 56 + insets.bottom;

  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerShadowVisible: false,
        headerTitleStyle: { fontFamily: fonts.bold, color: colors.textPrimary },
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: tabBarHeight,
          paddingBottom: insets.bottom,
          paddingTop: 8,
        },
        tabBarShowLabel: false,
      }}
    >
      <Tab.Screen
        name="ShopTab"
        component={ProductListScreen}
        options={{
          headerTitle: () => (
            <Logo width={140} height={28} />
          ),
          tabBarIcon: ({ focused }) => <TabIcon iconName={focused ? 'storefront' : 'storefront-outline'} label="Shop" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="CartTab"
        component={CartScreen}
        options={{
          title: 'Cart',
          tabBarIcon: ({ focused }) => <CartTabIcon focused={focused} />,
        }}
      />
      <Tab.Screen
        name="OrdersTab"
        component={OrderListScreen}
        options={{
          title: 'Orders',
          tabBarIcon: ({ focused }) => <TabIcon iconName={focused ? 'receipt' : 'receipt-outline'} label="Orders" focused={focused} />,
        }}
      />
    </Tab.Navigator>
  );
}

export function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
        <Stack.Screen name="Checkout" component={CheckoutScreen} />
        <Stack.Screen name="OrderConfirmation" component={OrderConfirmationScreen} />
        <Stack.Screen name="OrderDetail" component={OrderDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const tabStyles = StyleSheet.create({
  icon: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    minWidth: 60,
  },
  label: {
    color: colors.textTertiary,
  },
  labelActive: {
    color: colors.primary,
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -10,
    backgroundColor: colors.accent,
    borderRadius: 9,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    fontFamily: fonts.bold,
    fontSize: fontSizes.xxs,
    color: colors.white,
  },
});
