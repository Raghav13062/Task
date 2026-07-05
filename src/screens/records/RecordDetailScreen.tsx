import React from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { useRoute, RouteProp } from '@react-navigation/native';
import { AppAttachmentPreview, AppCard, AppText, Badge, Screen } from '@/components';
import { spacing } from '@/theme';
import { formatDate } from '@/utils/date';
import { useAppSelector } from '@/store/hooks';
import { selectRecordById } from '@/store/slices/records';
import type { RecordsStackParamList } from '@/navigation/types';

type Route = RouteProp<RecordsStackParamList, 'RecordDetail'>;

const RecordDetailScreen: React.FC = () => {
  const { recordId } = useRoute<Route>().params;
  const record = useAppSelector(s => selectRecordById(s, recordId));

  if (!record) {
    return (
      <Screen edges={['bottom']}>
        <View style={styles.center}>
          <AppText tone="muted">Record not found.</AppText>
        </View>
      </Screen>
    );
  }

  return (
    <Screen edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Badge label={record.type} tone="info" />
        <AppText variant="h2">{record.title}</AppText>
        <AppText tone="muted">
          {record.provider} · {formatDate(record.date)}
        </AppText>

        {record.tags.length > 0 ? (
          <AppText variant="bodySmall" tone="primary">
            {record.tags.map(t => `#${t}`).join('  ')}
          </AppText>
        ) : null}

        {record.attachment ? (
          <AppCard style={styles.card}>
            <AppText variant="label" tone="muted">
              Attachment
            </AppText>
            <AppAttachmentPreview
              kind={record.attachment.kind}
              name={record.attachment.name}
              onPress={() =>
                Alert.alert('Attachment', `Would open ${record.attachment?.name}.`)
              }
            />
          </AppCard>
        ) : null}

        <AppCard style={styles.card}>
          <AppText variant="label" tone="muted">
            Notes
          </AppText>
          <AppText>{record.notes}</AppText>
        </AppCard>
      </ScrollView>
    </Screen>
  );
};

const styles = StyleSheet.create({
  content: { padding: spacing.lg, gap: spacing.md },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  card: { gap: spacing.sm },
});

export default RecordDetailScreen;
