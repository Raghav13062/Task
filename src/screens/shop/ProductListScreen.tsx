import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, RefreshControl, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  AppEmptyState,
  AppErrorView,
  AppSearchBar,
  AppSkeleton,
  AppText,
  Badge,
  Screen,
} from '@/components';
import { Heart, ShoppingCart } from 'lucide-react-native';
import { spacing, useTheme } from '@/theme';
import { fixedItemLayout, listPerfProps } from '@/utils/listConfig';
import { useDebounce, useFeatureFlag } from '@/hooks';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  fetchProducts,
  selectCartCount,
  selectProductFilters,
  selectProductHasMore,
  selectProductIds,
  selectProductListError,
  selectProductListStatus,
  selectProductListTotal,
  setFilters,
} from '@/store/slices/shop';
import type { ShopStackParamList } from '@/navigation/types';
import ProductListItem, { PRODUCT_ROW_HEIGHT } from './components/ProductListItem';
import ProductFilters from './components/ProductFilters';

const getItemLayout = fixedItemLayout(PRODUCT_ROW_HEIGHT, spacing.md);

type Nav = NativeStackNavigationProp<ShopStackParamList, 'ProductList'>;

const ProductListScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const dispatch = useAppDispatch();
  const { colors } = useTheme();
  const wishlistEnabled = useFeatureFlag('wishlist');

  const ids = useAppSelector(selectProductIds);
  const status = useAppSelector(selectProductListStatus);
  const error = useAppSelector(selectProductListError);
  const total = useAppSelector(selectProductListTotal);
  const hasMore = useAppSelector(selectProductHasMore);
  const cartCount = useAppSelector(selectCartCount);
  const search = useAppSelector(s => selectProductFilters(s).search);
  const filters = useAppSelector(selectProductFilters);

  const [text, setText] = useState(search);
  const debounced = useDebounce(text);

  useEffect(() => {
    if (debounced !== search) {
      dispatch(setFilters({ search: debounced }));
    }
  }, [debounced, search, dispatch]);

  useEffect(() => {
    dispatch(fetchProducts({ reset: true }));
  }, [filters, dispatch]);

  const openProduct = useCallback(
    (productId: string) => navigation.navigate('ProductDetails', { productId }),
    [navigation],
  );

  const loadMore = useCallback(() => {
    if (hasMore && status === 'success') {
      dispatch(fetchProducts({ reset: false }));
    }
  }, [hasMore, status, dispatch]);

  const renderItem = useCallback(
    ({ item }: { item: string }) => <ProductListItem id={item} onPress={openProduct} />,
    [openProduct],
  );

  return (
    <Screen style={styles.screen} edges={['top']}>
      <View style={styles.header}>
        <AppText variant="h1">Shop</AppText>
        <View style={styles.headerActions}>
          {wishlistEnabled ? (
            <Pressable
              onPress={() => navigation.navigate('Wishlist')}
              accessibilityRole="button"
              accessibilityLabel="Wishlist"
              style={styles.iconBtn}>
              <Heart size={24} color={colors.text} strokeWidth={1.5} />
            </Pressable>
          ) : null}
          <Pressable
            onPress={() => navigation.navigate('Cart')}
            accessibilityRole="button"
            accessibilityLabel="Cart"
            style={styles.iconBtn}>
            <ShoppingCart size={24} color={colors.text} strokeWidth={1.5} />
            {cartCount > 0 ? (
              <View style={styles.badgeWrapper}>
                <Badge label={String(cartCount)} tone="danger" />
              </View>
            ) : null}
          </Pressable>
        </View>
      </View>
      <AppSearchBar value={text} onChangeText={setText} placeholder="Search products..." />
      <ProductFilters />
      <ListBody
        ids={ids}
        status={status}
        error={error}
        total={total}
        renderItem={renderItem}
        onEndReached={loadMore}
        onRefresh={() => dispatch(fetchProducts({ reset: true }))}
        onClearFilters={() => dispatch(setFilters({ category: null, inStockOnly: false, search: '' }))}
      />
    </Screen>
  );
};

const ListBody: React.FC<{
  ids: string[];
  status: ReturnType<typeof selectProductListStatus>;
  error: ReturnType<typeof selectProductListError>;
  total: number;
  renderItem: ({ item }: { item: string }) => React.ReactElement | null;
  onEndReached: () => void;
  onRefresh: () => void;
  onClearFilters: () => void;
}> = ({ ids, status, error, total, renderItem, onEndReached, onRefresh, onClearFilters }) => {
  const { colors } = useTheme();

  if (status === 'loading' && ids.length === 0) {
    return <ProductListSkeleton />;
  }
  if (status === 'error' && ids.length === 0 && error) {
    return <AppErrorView error={error} onRetry={onRefresh} />;
  }
  if (status === 'success' && ids.length === 0) {
    return (
      <AppEmptyState
        icon="🛍️"
        title="No products found"
        message="Try a different category or clear your filters."
        actionLabel="Clear filters"
        onAction={onClearFilters}
      />
    );
  }

  return (
    <View style={styles.listWrap}>
      {total > 0 ? (
        <View style={styles.countContainer}>
          <AppText variant="caption" tone="onPrimary" style={styles.countText}>
            {total} products found
          </AppText>
        </View>
      ) : null}
      <FlatList
        data={ids}
        keyExtractor={id => id}
        renderItem={renderItem}
        getItemLayout={getItemLayout}
        ItemSeparatorComponent={Separator}
        contentContainerStyle={styles.listContent}
        ListFooterComponent={
          status === 'loadingMore' ? (
            <ActivityIndicator color={colors.primary} style={styles.footer} />
          ) : null
        }
        onEndReached={onEndReached}
        onEndReachedThreshold={0.5}
        refreshControl={
          <RefreshControl refreshing={status === 'loading'} onRefresh={onRefresh} tintColor={colors.primary} />
        }
        {...listPerfProps}
      />
    </View>
  );
};

const Separator = () => <View style={styles.separator} />;

const ProductListSkeleton = () => (
  <View style={styles.listContent}>
    {Array.from({ length: 7 }).map((_, i) => (
      <View key={i} style={styles.skeletonRow}>
        <AppSkeleton width="70%" height={18} />
        <AppSkeleton width="40%" height={12} />
        <AppSkeleton width="30%" height={16} />
      </View>
    ))}
  </View>
);

const styles = StyleSheet.create({
  screen: { paddingHorizontal: spacing.lg, gap: spacing.sm },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: spacing.sm },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.04)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeWrapper: {
    position: 'absolute',
    top: -4,
    right: -4,
  },
  cartIcon: { fontSize: 20 },
  listWrap: { flex: 1 },
   listContent: { paddingBottom: spacing.lg },
  countContainer: {
    backgroundColor: '#4F46E5', 
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: spacing.sm,
  },
  countText: {
    fontWeight: 'bold',
  },
  separator: { height: spacing.md },
  footer: { paddingVertical: spacing.lg },
  skeletonRow: { gap: spacing.sm, paddingVertical: spacing.md },
});

export default ProductListScreen;
