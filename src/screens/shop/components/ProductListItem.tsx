import React, { useCallback } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { AppCard, AppText, Badge } from '@/components';
import { radius, spacing, useTheme } from '@/theme';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  addToCart,
  selectIsWishlisted,
  selectProductById,
  toggleWishlist,
} from '@/store/slices/shop';
import { Heart } from 'lucide-react-native';

interface Props {
  id: string;
  onPress: (id: string) => void;
}

 export const PRODUCT_ROW_HEIGHT = 136;

export const getProductImageUrl = (category: string) => {
  const map: Record<string, string> = {
    'Herbs': 'https://images.unsplash.com/photo-1596547609652-9cb5d8d1f7cb?auto=format&fit=crop&w=400&q=80',
    'Oils': 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=400&q=80',
    'Supplements': 'https://images.unsplash.com/photo-1584308666744-24d5e16f3d97?auto=format&fit=crop&w=400&q=80',
    'Teas': 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=400&q=80',
    'Skincare': 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=400&q=80',
    'Haircare': 'https://images.unsplash.com/photo-1585232351009-aa87416fca90?auto=format&fit=crop&w=400&q=80',
    'Digestive': 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=400&q=80',
    'Immunity': 'https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?auto=format&fit=crop&w=400&q=80'
  };
  return map[category] || 'https://images.unsplash.com/photo-1607083206968-13611e3d76ba?auto=format&fit=crop&w=400&q=80';
};

const ProductListItem: React.FC<Props> = ({ id, onPress }) => {
  const dispatch = useAppDispatch();
  const { colors } = useTheme();
  const product = useAppSelector(s => selectProductById(s, id));
  const wishlisted = useAppSelector(s => selectIsWishlisted(s, id));

  const onAdd = useCallback(() => {
    if (product) {
      dispatch(addToCart(product));
    }
  }, [dispatch, product]);

  if (!product) {
    return null;
  }

  return (
    <AppCard style={styles.card} onPress={() => onPress(id)}>
      <View style={styles.top}>
        <Image
          source={{ uri: getProductImageUrl(product.category) }}
          style={styles.imageContainer}
        />
        <View style={styles.info}>
          <AppText variant="h3" numberOfLines={1}>
            {product.title}
          </AppText>
          <AppText variant="caption" tone="muted">
            {product.brand} · {product.unit}
          </AppText>
          <AppText variant="caption" tone="muted">
            ⭐ {product.rating.toFixed(1)} ({product.reviewCount})
          </AppText>
        </View>
        <Pressable
          onPress={() => dispatch(toggleWishlist(id))}
          hitSlop={8}
          accessibilityLabel={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          style={styles.heartBtn}>
          <Heart size={20} color={wishlisted ? colors.danger : colors.text} fill={wishlisted ? colors.danger : 'transparent'} strokeWidth={1.5} />
        </Pressable>
      </View>

      <View style={styles.bottom}>
        <View style={styles.price}>
          <AppText variant="label">₹{product.priceInr}</AppText>
          {product.discountPct > 0 ? (
            <>
              <AppText variant="caption" tone="faint" style={styles.mrp}>
                ₹{product.mrpInr}
              </AppText>
              <AppText variant="caption" tone="primary">
                {product.discountPct}% off
              </AppText>
            </>
          ) : null}
        </View>

        {product.inStock ? (
          <Pressable
            onPress={onAdd}
            accessibilityRole="button"
            style={[styles.add, { backgroundColor: colors.primary }]}>
            <AppText variant="label" tone="onPrimary">
              Add to Cart
            </AppText>
          </Pressable>
        ) : (
          <Badge label="Out of stock" tone="danger" />
        )}
      </View>
    </AppCard>
  );
};

const styles = StyleSheet.create({
  card: { height: PRODUCT_ROW_HEIGHT, justifyContent: 'space-between', padding: spacing.md, borderRadius: radius.lg },
  top: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.md },
  imageContainer: {
    width: 60,
    height: 60,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
  },
  imageEmoji: { fontSize: 32 },
  info: { flex: 1, gap: 2, justifyContent: 'center' },
  heartBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.03)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heart: { fontSize: 20 },
  bottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  price: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  mrp: { textDecorationLine: 'line-through' },
  add: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
  },
});

export default React.memo(ProductListItem);
