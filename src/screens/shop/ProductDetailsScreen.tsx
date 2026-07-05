import React, { useEffect } from 'react';
import { Image, ScrollView, StyleSheet, View } from 'react-native';
import { useRoute, RouteProp } from '@react-navigation/native';
import { AppCard, AppErrorView, AppText, Badge, Button, Screen } from '@/components';
import { spacing } from '@/theme';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  addToCart,
  fetchProductDetail,
  selectIsWishlisted,
  selectProductById,
  selectProductDetailError,
  selectProductDetailStatus,
  toggleWishlist,
} from '@/store/slices/shop';
import type { ShopStackParamList } from '@/navigation/types';

import { Heart } from 'lucide-react-native';
import { getProductImageUrl } from './components/ProductListItem';

type Route = RouteProp<ShopStackParamList, 'ProductDetails'>;

const ProductDetailsScreen: React.FC = () => {
  const { productId } = useRoute<Route>().params;
  const dispatch = useAppDispatch();

  const product = useAppSelector(s => selectProductById(s, productId));
  const wishlisted = useAppSelector(s => selectIsWishlisted(s, productId));
  const status = useAppSelector(selectProductDetailStatus);
  const error = useAppSelector(selectProductDetailError);

  useEffect(() => {
    if (!product) {
      dispatch(fetchProductDetail(productId));
    }
  }, [product, productId, dispatch]);

  if (!product) {
    if (status === 'error' && error) {
      return (
        <Screen edges={['bottom']}>
          <AppErrorView error={error} onRetry={() => dispatch(fetchProductDetail(productId))} />
        </Screen>
      );
    }
    return (
      <Screen edges={['bottom']}>
        <View style={styles.center}>
          <AppText tone="muted">Loading…</AppText>
        </View>
      </Screen>
    );
  }

  return (
    <Screen edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Image
          source={{ uri: getProductImageUrl(product.category) }}
          style={styles.imageHeaderContainer}
          resizeMode="cover"
        />
        <AppText variant="h2">{product.title}</AppText>
        <AppText tone="muted">
          {product.brand} · {product.unit} · {product.category}
        </AppText>

        <View style={styles.priceRow}>
          <AppText variant="h2" tone="primary">
            ₹{product.priceInr}
          </AppText>
          {product.discountPct > 0 ? (
            <>
              <AppText tone="faint" style={styles.mrp}>
                ₹{product.mrpInr}
              </AppText>
              <Badge label={`${product.discountPct}% off`} tone="success" />
            </>
          ) : null}
        </View>

        <AppCard>
          <AppText tone="muted">Rating</AppText>
          <AppText variant="label">
            ⭐ {product.rating.toFixed(1)} · {product.reviewCount} reviews
          </AppText>
        </AppCard>

        {!product.inStock ? <Badge label="Out of stock" tone="danger" /> : null}
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title={wishlisted ? '♥ Wishlisted' : '♡ Wishlist'}
          variant="secondary"
          fullWidth={false}
          onPress={() => dispatch(toggleWishlist(productId))}
          style={styles.wishBtn}
        />
        <Button
          title={product.inStock ? 'Add to cart' : 'Unavailable'}
          disabled={!product.inStock}
          onPress={() => dispatch(addToCart(product))}
          style={styles.addBtn}
        />
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  content: { padding: spacing.lg, gap: spacing.md },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  imageHeaderContainer: {
    height: 200,
    backgroundColor: 'rgba(0,0,0,0.03)',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
  },
  largeEmoji: { fontSize: 80 },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  mrp: { textDecorationLine: 'line-through' },
  footer: { flexDirection: 'row', gap: spacing.md, padding: spacing.lg },
  wishBtn: { flex: 1 },
  addBtn: { flex: 1 },
});

export default ProductDetailsScreen;
