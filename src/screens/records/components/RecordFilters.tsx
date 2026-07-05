import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Chip } from '@/components';
import { spacing } from '@/theme';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectAllTags, selectRecordFilters, setFilters } from '@/store/slices/records';
import { RECORD_TYPES } from '@/services/records/types';

const RecordFilters: React.FC = () => {
  const dispatch = useAppDispatch();
  const filters = useAppSelector(selectRecordFilters);
  const tags = useAppSelector(selectAllTags);

  return (
    <View style={styles.wrap}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        <Chip
          label={filters.sort === 'newest' ? 'Newest' : 'Oldest'}
          selected
          onPress={() => dispatch(setFilters({ sort: filters.sort === 'newest' ? 'oldest' : 'newest' }))}
        />
        {RECORD_TYPES.map(type => (
          <Chip
            key={type}
            label={type}
            selected={filters.type === type}
            onPress={() => dispatch(setFilters({ type: filters.type === type ? null : type }))}
          />
        ))}
      </ScrollView>

      {tags.length > 0 ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
          {tags.map(tag => (
            <Chip
              key={tag}
              label={`#${tag}`}
              selected={filters.tag === tag}
              onPress={() => dispatch(setFilters({ tag: filters.tag === tag ? null : tag }))}
            />
          ))}
        </ScrollView>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: { gap: spacing.sm },
  row: { gap: spacing.sm, paddingVertical: spacing.xs },
});

export default RecordFilters;
