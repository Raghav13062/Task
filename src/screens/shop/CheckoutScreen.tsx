import React from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppCard, AppText, Button, Screen } from '@/components';
import { spacing, useTheme } from '@/theme';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { clearCart, selectCart, selectCartCount, selectCartSubtotal } from '@/store/slices/shop';
import type { ShopStackParamList } from '@/navigation/types';

type Nav = NativeStackNavigationProp<ShopStackParamList, 'Checkout'>;

const CheckoutScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const dispatch = useAppDispatch();
  const { colors } = useTheme();
  const cart = useAppSelector(selectCart);
  const count = useAppSelector(selectCartCount);
  const subtotal = useAppSelector(selectCartSubtotal);
  const placeOrder = () => {
    dispatch(clearCart());
    Alert.alert('Order placed', 'Your order has been placed successfully.', [
      { text: 'Continue shopping', onPress: () => navigation.navigate('ProductList') },
    ]);
  };

  return (
    <Screen edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <AppCard style={styles.card}>
          {cart.map(item => (
            <View key={item.productId} style={styles.itemRow}>
              <AppText numberOfLines={1} style={styles.itemTitle}>
                {item.qty} × {item.title}
              </AppText>
              <AppText variant="label">₹{item.priceInr * item.qty}</AppText>
            </View>
          ))}
        </AppCard>

        <AppCard style={styles.card}>
          <SummaryRow label={`Items (${count})`} value={`₹${subtotal}`} />
          <SummaryRow label="Delivery" value="Free" />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <SummaryRow label="Total" value={`₹${subtotal}`} strong />
        </AppCard>
      </ScrollView>

      <View style={styles.footer}>
        <Button title="Place order" disabled={cart.length === 0} onPress={placeOrder} />
      </View>
    </Screen>
  );
};

const SummaryRow: React.FC<{ label: string; value: string; strong?: boolean }> = ({
  label,
  value,
  strong,
}) => (
  <View style={styles.summaryRow}>
    <AppText tone={strong ? 'default' : 'muted'} variant={strong ? 'h3' : 'body'}>
      {label}
    </AppText>
    <AppText variant={strong ? 'h3' : 'label'}>{value}</AppText>
  </View>
);

const styles = StyleSheet.create({
  content: { padding: spacing.lg, gap: spacing.md },
  card: { gap: spacing.sm },
  itemRow: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.md },
  itemTitle: { flex: 1 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  divider: { height: StyleSheet.hairlineWidth, marginVertical: spacing.xs },
  footer: { padding: spacing.lg },
});

export default CheckoutScreen;
