import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing, commonStyles } from '../theme';
import { CustomText } from '../components/common/CustomText';
import { AnimatedCheckmark } from '../components/common/AnimatedCheckmark';
import { Button } from '../components/common/Button';
import { RootStackParamList } from '../navigation/RootNavigator';

type RouteType = RouteProp<RootStackParamList, 'OrderConfirmation'>;
type Nav = NativeStackNavigationProp<RootStackParamList>;

export function OrderConfirmationScreen() {
  const route = useRoute<RouteType>();
  const navigation = useNavigation<Nav>();
  const insets = useSafeAreaInsets();
  const { orderId } = route.params;

  return (
    <View style={styles.container}>
      <View style={styles.center}>
        <View style={styles.checkmark}>
          <AnimatedCheckmark size={90} />
        </View>

        <CustomText variant="h1" style={styles.title}>Order Placed!</CustomText>
        <CustomText variant="body" style={styles.subtitle}>Your order has been successfully created</CustomText>
      </View>

      <View style={[styles.buttons, { paddingBottom: insets.bottom + spacing.lg }]}>
        <Button
          title="View Order"
          onPress={() => navigation.replace('OrderDetail', { orderId })}
        />
        <Button
          title="Continue Shopping"
          variant="outline"
          onPress={() => navigation.navigate('MainTabs', { screen: 'ShopTab' })}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: commonStyles.screenContainer,
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xxxl,
  },
  checkmark: {
    marginBottom: spacing.xxl,
  },
  title: {
    marginBottom: spacing.sm,
  },
  subtitle: {
    color: colors.textSecondary,
    textAlign: 'center',
  },
  buttons: {
    gap: spacing.md,
    paddingHorizontal: spacing.xxxl,
    paddingTop: spacing.lg,
  },
});
