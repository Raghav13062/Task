import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppCard, AppText, Badge, BadgeTone } from '@/components';
import { spacing } from '@/theme';
import { formatDate } from '@/utils/date';
import { useAppSelector } from '@/store/hooks';
import { selectRecordById } from '@/store/slices/records';
import type { RecordType } from '@/services/records/types';

interface Props {
  id: string;
  onPress: (id: string) => void;
}

const TYPE_TONE: Record<RecordType, BadgeTone> = {
  'Lab Report': 'info',
  Prescription: 'success',
  Consultation: 'neutral',
  Vaccination: 'warning',
  Allergy: 'danger',
};

const RecordListItem: React.FC<Props> = ({ id, onPress }) => {
  const record = useAppSelector(s => selectRecordById(s, id));
  if (!record) {
    return null;
  }

  return (
    <AppCard style={styles.card} onPress={() => onPress(id)}>
      <View style={styles.top}>
        <Badge label={record.type} tone={TYPE_TONE[record.type]} />
        <AppText variant="caption" tone="faint">
          {formatDate(record.date)}
        </AppText>
      </View>
      <AppText variant="h3" numberOfLines={1}>
        {record.title}
      </AppText>
      <AppText variant="bodySmall" tone="muted" numberOfLines={1}>
        {record.provider}
        {record.attachment ? `  ·  ${record.attachment.kind === 'pdf' ? '📄' : '🖼'}` : ''}
      </AppText>
      {record.tags.length > 0 ? (
        <AppText variant="caption" tone="faint" numberOfLines={1}>
          {record.tags.map(t => `#${t}`).join('  ')}
        </AppText>
      ) : null}
    </AppCard>
  );
};

const styles = StyleSheet.create({
  card: { gap: spacing.xs },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});

export default React.memo(RecordListItem);
