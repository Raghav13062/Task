import React, { useCallback, useEffect, useState } from 'react';
import { RefreshControl, SectionList, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  AppEmptyState,
  AppErrorView,
  AppSearchBar,
  AppSkeleton,
  AppText,
  Screen,
} from '@/components';
import { spacing, useTheme } from '@/theme';
import { listPerfProps } from '@/utils/listConfig';
import { useDebounce } from '@/hooks';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  fetchRecords,
  selectRecordCount,
  selectRecordFilters,
  selectRecordsError,
  selectRecordsStatus,
  selectTimelineSections,
  setFilters,
} from '@/store/slices/records';
import type { RecordsStackParamList } from '@/navigation/types';
import RecordListItem from './components/RecordListItem';
import RecordFilters from './components/RecordFilters';

type Nav = NativeStackNavigationProp<RecordsStackParamList, 'Timeline'>;

const RecordsTimelineScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const dispatch = useAppDispatch();
  const sections = useAppSelector(selectTimelineSections);
  const status = useAppSelector(selectRecordsStatus);
  const error = useAppSelector(selectRecordsError);
  const count = useAppSelector(selectRecordCount);
  const search = useAppSelector(s => selectRecordFilters(s).search);
  const [text, setText] = useState(search);
  const debounced = useDebounce(text);
   useEffect(() => {
    dispatch(fetchRecords());
  }, [dispatch]);

  useEffect(() => {
    if (debounced !== search) {
      dispatch(setFilters({ search: debounced }));
    }
  }, [debounced, search, dispatch]);

  const openRecord = useCallback(
    (recordId: string) => navigation.navigate('RecordDetail', { recordId }),
    [navigation],
  );

  const renderItem = useCallback(
    ({ item }: { item: string }) => <RecordListItem id={item} onPress={openRecord} />,
    [openRecord],
  );

  return (
    <Screen style={styles.screen} edges={['top']}>
      <AppText variant="h1">Health Records</AppText>
      <AppSearchBar value={text} onChangeText={setText} placeholder="Search records..." />
      <RecordFilters />

      <Body
        sections={sections}
        status={status}
        error={error}
        count={count}
        renderItem={renderItem}
        onRefresh={() => dispatch(fetchRecords())}
        onClear={() => dispatch(setFilters({ type: null, tag: null, search: '' }))}
      />
    </Screen>
  );
};

const Body: React.FC<{
  sections: ReturnType<typeof selectTimelineSections>;
  status: ReturnType<typeof selectRecordsStatus>;
  error: ReturnType<typeof selectRecordsError>;
  count: number;
  renderItem: ({ item }: { item: string }) => React.ReactElement | null;
  onRefresh: () => void;
  onClear: () => void;
}> = ({ sections, status, error, count, renderItem, onRefresh, onClear }) => {
  const { colors } = useTheme();

  if (status === 'loading' && count === 0) {
    return <TimelineSkeleton />;
  }
  if (status === 'error' && count === 0 && error) {
    return <AppErrorView error={error} onRetry={onRefresh} />;
  }
  if (status === 'success' && sections.length === 0) {
    return (
      <AppEmptyState
        icon="🗂"
        title="No records match"
        message="Try clearing filters or a different search."
        actionLabel="Clear filters"
        onAction={onClear}
      />
    );
  }

  return (
    <SectionList
      sections={sections}
      keyExtractor={id => id}
      renderItem={renderItem}
      renderSectionHeader={({ section }) => (
        <View style={styles.sectionHeader}>
          <AppText variant="label" tone="muted">
            {section.title}
          </AppText>
        </View>
      )}
      stickySectionHeadersEnabled
      contentContainerStyle={styles.listContent}
      ItemSeparatorComponent={Separator}
      refreshControl={
        <RefreshControl refreshing={status === 'loading'} onRefresh={onRefresh} tintColor={colors.primary} />
      }
      {...listPerfProps}
    />
  );
};

const Separator = () => <View style={styles.separator} />;

const TimelineSkeleton = () => (
  <View style={styles.listContent}>
    {Array.from({ length: 8 }).map((_, i) => (
      <View key={i} style={styles.skeletonRow}>
        <AppSkeleton width="30%" height={14} />
        <AppSkeleton width="80%" height={18} />
        <AppSkeleton width="50%" height={12} />
      </View>
    ))}
  </View>
);

const styles = StyleSheet.create({
  screen: { paddingHorizontal: spacing.lg, gap: spacing.sm },
  listContent: { paddingVertical: spacing.sm },
  sectionHeader: { paddingVertical: spacing.sm },
  separator: { height: spacing.md },
  skeletonRow: { gap: spacing.sm, paddingVertical: spacing.md },
});

export default RecordsTimelineScreen;
