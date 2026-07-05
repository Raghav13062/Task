import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Chip } from '@/components';
import { spacing } from '@/theme';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectProductFilters, setFilters } from '@/store/slices/shop';
import { CATEGORIES, ProductSort } from '@/services/shop/types';

const SORTS: { key: ProductSort; label: string }[] = [
  { key: 'popular', label: 'Popular' },
  { key: 'rating', label: 'Top rated' },
  { key: 'priceAsc', label: 'Price ↑' },
  { key: 'priceDesc', label: 'Price ↓' },
];

const ProductFilters: React.FC = () => {
  const dispatch = useAppDispatch();
  const filters = useAppSelector(selectProductFilters);

  return (
    <View style={styles.wrap}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        <Chip
          label="In stock"
          selected={filters.inStockOnly}
          onPress={() => dispatch(setFilters({ inStockOnly: !filters.inStockOnly }))}
        />
        {CATEGORIES.map(cat => (
          <Chip
            key={cat}
            label={cat}
            selected={filters.category === cat}
            onPress={() => dispatch(setFilters({ category: filters.category === cat ? null : cat }))}
          />
        ))}
      </ScrollView>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {SORTS.map(s => (
          <Chip
            key={s.key}
            label={s.label}
            selected={filters.sort === s.key}
            onPress={() => dispatch(setFilters({ sort: s.key }))}
          />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: { gap: spacing.sm },
  row: { gap: spacing.sm, paddingVertical: spacing.xs },
});

export default ProductFilters;
