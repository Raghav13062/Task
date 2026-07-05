import React, { useCallback } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppCard, AppEmptyState, AppQuantityStepper, AppText, Button, Screen } from '@/components';
import { spacing } from '@/theme';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { removeFromCart, selectCart, selectCartSubtotal, setQty } from '@/store/slices/shop';
import type { CartItem } from '@/services/shop/types';
import type { ShopStackParamList } from '@/navigation/types';

type Nav = NativeStackNavigationProp<ShopStackParamList, 'Cart'>;

const CartLine: React.FC<{
  item: CartItem;
  onQty: (productId: string, qty: number) => void;
  onRemove: (productId: string) => void;
}> = ({ item, onQty, onRemove }) => (
  <AppCard style={styles.line}>
    <View style={styles.lineInfo}>
      <AppText variant="h3" numberOfLines={1}>
        {item.title}
      </AppText>
      <AppText tone="muted">₹{item.priceInr} each</AppText>
      <AppText variant="label">₹{item.priceInr * item.qty}</AppText>
    </View>
    <View style={styles.lineActions}>
      <AppQuantityStepper value={item.qty} onChange={q => onQty(item.productId, q)} />
      <Button title="Remove" variant="ghost" fullWidth={false} onPress={() => onRemove(item.productId)} />
    </View>
  </AppCard>
);

const CartScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const dispatch = useAppDispatch();
  const cart = useAppSelector(selectCart);
  const subtotal = useAppSelector(selectCartSubtotal);

  const onQty = useCallback(
    (productId: string, qty: number) => dispatch(setQty({ productId, qty })),
    [dispatch],
  );
  const onRemove = useCallback((productId: string) => dispatch(removeFromCart(productId)), [dispatch]);

  if (cart.length === 0) {
    return (
      <Screen edges={['bottom']}>
        <AppEmptyState
          icon="🛒"
          title="Your cart is empty"
          message="Add a few products and they'll show up here."
          actionLabel="Browse products"
          onAction={() => navigation.navigate('ProductList')}
        />
      </Screen>
    );
  }

  return (
    <Screen edges={['bottom']}>
      <FlatList
        data={cart}
        keyExtractor={i => i.productId}
        renderItem={({ item }) => <CartLine item={item} onQty={onQty} onRemove={onRemove} />}
        ItemSeparatorComponent={Separator}
        contentContainerStyle={styles.list}
      />
      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <AppText tone="muted">Subtotal</AppText>
          <AppText variant="h3">₹{subtotal}</AppText>
        </View>
        <Button title="Proceed to checkout" onPress={() => navigation.navigate('Checkout')} />
      </View>
    </Screen>
  );
};

const Separator = () => <View style={styles.separator} />;

const styles = StyleSheet.create({
  list: { padding: spacing.lg },
  separator: { height: spacing.md },
  line: { flexDirection: 'row', gap: spacing.md, alignItems: 'center' },
  lineInfo: { flex: 1, gap: 2 },
  lineActions: { alignItems: 'flex-end', gap: spacing.xs },
  footer: { padding: spacing.lg, gap: spacing.md },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
});

export default CartScreen;
