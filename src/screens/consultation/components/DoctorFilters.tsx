import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Chip } from '@/components';
import { spacing } from '@/theme';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectFilters, setFilters } from '@/store/slices/consultation';
import { DoctorSort, SPECIALTIES } from '@/services/consultation/types';

const SORTS: { key: DoctorSort; label: string }[] = [
  { key: 'rating', label: 'Top rated' },
  { key: 'experience', label: 'Experience' },
  { key: 'feeAsc', label: 'Price ↑' },
  { key: 'feeDesc', label: 'Price ↓' },
];

 
const DoctorFilters: React.FC = () => {
  const dispatch = useAppDispatch();
  const filters = useAppSelector(selectFilters);

  return (
    <View style={styles.wrap}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}>
        {SPECIALTIES.map(s => (
          <Chip
            key={s}
            label={s}
            selected={filters.specialty === s}
             onPress={() => dispatch(setFilters({ specialty: filters.specialty === s ? null : s }))}
          />
        ))}
      </ScrollView>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}>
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

export default DoctorFilters;
