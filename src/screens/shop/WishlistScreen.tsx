import React, { useEffect } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { AppCard, AppEmptyState, AppSkeleton, AppText, Button, Screen } from '@/components';
import { spacing } from '@/theme';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  addToCart,
  fetchProductDetail,
  selectProductById,
  selectWishlist,
  toggleWishlist,
} from '@/store/slices/shop';

const WishlistRow: React.FC<{ id: string }> = ({ id }) => {
  const dispatch = useAppDispatch();
  const product = useAppSelector(s => selectProductById(s, id));

  useEffect(() => {
    if (!product) {
      dispatch(fetchProductDetail(id));
    }
  }, [product, id, dispatch]);

  if (!product) {
    return (
      <AppCard style={styles.row}>
        <View style={styles.info}>
          <AppSkeleton width="70%" height={18} />
          <AppSkeleton width="30%" height={14} />
        </View>
      </AppCard>
    );
  }

  return (
    <AppCard style={styles.row}>
      <View style={styles.info}>
        <AppText variant="h3" numberOfLines={1}>
          {product.title}
        </AppText>
        <AppText variant="label" tone="primary">
          ₹{product.priceInr}
        </AppText>
      </View>
      <View style={styles.actions}>
        <Button
          title="Add to cart"
          fullWidth={false}
          disabled={!product.inStock}
          onPress={() => dispatch(addToCart(product))}
        />
        <Button
          title="Remove"
          variant="ghost"
          fullWidth={false}
          onPress={() => dispatch(toggleWishlist(id))}
        />
      </View>
    </AppCard>
  );
};

const WishlistScreen: React.FC = () => {
  const wishlist = useAppSelector(selectWishlist);

  if (wishlist.length === 0) {
    return (
      <Screen edges={['bottom']}>
        <AppEmptyState
          icon="♥"
          title="No saved items"
          message="Tap the heart on any product to save it for later."
        />
      </Screen>
    );
  }

  return (
    <Screen edges={['bottom']}>
      <FlatList
        data={wishlist}
        keyExtractor={id => id}
        renderItem={({ item }) => <WishlistRow id={item} />}
        ItemSeparatorComponent={Separator}
        contentContainerStyle={styles.list}
      />
    </Screen>
  );
};

const Separator = () => <View style={styles.separator} />;

const styles = StyleSheet.create({
  list: { padding: spacing.lg },
  separator: { height: spacing.md },
  row: { gap: spacing.md },
  info: { gap: 4 },
  actions: { flexDirection: 'row', gap: spacing.sm, justifyContent: 'flex-end' },
});

export default WishlistScreen;
