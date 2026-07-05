import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, RefreshControl, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  AppEmptyState,
  AppErrorView,
  AppSearchBar,
  AppSkeleton,
  AppText,
  Button,
  Screen,
} from '@/components';
import { spacing, useTheme } from '@/theme';
import { fixedItemLayout, listPerfProps } from '@/utils/listConfig';
import { useDebounce } from '@/hooks';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  fetchDoctors,
  selectDoctorIds,
  selectFilters,
  selectHasMore,
  selectListError,
  selectListStatus,
  selectListTotal,
  setFilters,
} from '@/store/slices/consultation';
import type { ConsultationStackParamList } from '@/navigation/types';
import DoctorListItem, { DOCTOR_ROW_HEIGHT } from './components/DoctorListItem';
import DoctorFilters from './components/DoctorFilters';

const getItemLayout = fixedItemLayout(DOCTOR_ROW_HEIGHT, spacing.md);

type Nav = NativeStackNavigationProp<ConsultationStackParamList, 'DoctorList'>;

const DoctorListScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const dispatch = useAppDispatch();
  const ids = useAppSelector(selectDoctorIds);
  const status = useAppSelector(selectListStatus);
  const error = useAppSelector(selectListError);
  const total = useAppSelector(selectListTotal);
  const hasMore = useAppSelector(selectHasMore);
  const search = useAppSelector(s => selectFilters(s).search);
  const filters = useAppSelector(selectFilters);

  const [text, setText] = useState(search);
  const debounced = useDebounce(text);

   useEffect(() => {
    if (debounced !== search) {
      dispatch(setFilters({ search: debounced }));
    }
  }, [debounced, search, dispatch]);

   useEffect(() => {
    dispatch(fetchDoctors({ reset: true }));
  }, [filters, dispatch]);

  const openDoctor = useCallback(
    (doctorId: string) => navigation.navigate('DoctorDetails', { doctorId }),
    [navigation],
  );

  const loadMore = useCallback(() => {
    if (hasMore && status === 'success') {
      dispatch(fetchDoctors({ reset: false }));
    }
  }, [hasMore, status, dispatch]);

  const renderItem = useCallback(
    ({ item }: { item: string }) => <DoctorListItem id={item} onPress={openDoctor} />,
    [openDoctor],
  );

  return (
    <Screen style={styles.screen} edges={['top']}>
      <View style={styles.header}>
        <AppText variant="h1">Consultations</AppText>
        
      </View>

      <AppSearchBar value={text} onChangeText={setText} placeholder="Search doctors..." />
      <DoctorFilters />

      <ListBody
        ids={ids}
        status={status}
        error={error}
        total={total}
        renderItem={renderItem}
        onEndReached={loadMore}
        onRefresh={() => dispatch(fetchDoctors({ reset: true }))}
        onClearFilters={() => dispatch(setFilters({ specialty: null, search: '' }))}
      />
    </Screen>
  );
};

 const ListBody: React.FC<{
  ids: string[];
  status: ReturnType<typeof selectListStatus>;
  error: ReturnType<typeof selectListError>;
  total: number;
  renderItem: ({ item }: { item: string }) => React.ReactElement | null;
  onEndReached: () => void;
  onRefresh: () => void;
  onClearFilters: () => void;
}> = ({ ids, status, error, total, renderItem, onEndReached, onRefresh, onClearFilters }) => {
  const { colors } = useTheme();

  if (status === 'loading' && ids.length === 0) {
    return <DoctorListSkeleton />;
  }
  if (status === 'error' && ids.length === 0 && error) {
    return <AppErrorView error={error} onRetry={onRefresh} />;
  }
  if (status === 'success' && ids.length === 0) {
    return (
      <AppEmptyState
        title="No doctors match"
        message="Try clearing filters or searching a different specialty."
        actionLabel="Clear filters"
        onAction={onClearFilters}
      />
    );
  }
 
  return (
    <View style={styles.listWrap}>
      {total > 0 ? (
        <AppText variant="caption" tone="faint" style={styles.count}>
          {total} doctors
        </AppText>
      ) : null}
      <FlatList
        data={ids}
        keyExtractor={id => id}
        renderItem={renderItem}
        getItemLayout={getItemLayout}
        showsVerticalScrollIndicator={false}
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

const DoctorListSkeleton = () => (
  <View style={styles.listContent}>
    {Array.from({ length: 7 }).map((_, i) => (
      <View key={i} style={styles.skeletonRow}>
        <AppSkeleton width={48} height={48} style={styles.skeletonAvatar} />
        <View style={styles.skeletonBody}>
          <AppSkeleton width="60%" height={16} />
          <AppSkeleton width="40%" height={12} />
          <AppSkeleton width="50%" height={12} />
        </View>
      </View>
    ))}
  </View>
);

const styles = StyleSheet.create({
  screen: { paddingHorizontal: spacing.lg, gap: spacing.sm },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  listWrap: { flex: 1 },
 
  listContent: { paddingBottom: spacing.lg },
  count: { marginBottom: spacing.xs },
  separator: { height: spacing.md },
  footer: { paddingVertical: spacing.lg },
  skeletonRow: { flexDirection: 'row', gap: spacing.md, paddingVertical: spacing.md },
  skeletonAvatar: { borderRadius: 24 },
  skeletonBody: { flex: 1, gap: spacing.sm, justifyContent: 'center' },
});

export default DoctorListScreen;
