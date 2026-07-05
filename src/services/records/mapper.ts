import { RawRecord } from '@/data/records';
import { Attachment, HealthRecord, RecordType, RECORD_TYPES } from './types';

const isType = (v: string): v is RecordType => (RECORD_TYPES as string[]).includes(v);

const toAttachment = (kind: string, name: string): Attachment | null => {
  if (kind === 'image' || kind === 'pdf') {
    return { kind, name };
  }
  return null;
};

export const mapRecord = (raw: RawRecord): HealthRecord | null => {
  if (!raw.id || !raw.title.trim() || !isType(raw.type)) {
    return null;
  }
  if (Number.isNaN(new Date(raw.date).getTime())) {
    return null;
  }

  return {
    id: raw.id,
    type: raw.type,
    title: raw.title.trim(),
    date: raw.date,
    provider: raw.provider,
    tags: raw.tags ? raw.tags.split(',').filter(Boolean) : [],
    attachment: toAttachment(raw.attachment_kind, raw.attachment_name),
    notes: raw.notes,
  };
};

export const mapRecords = (rows: RawRecord[]): HealthRecord[] =>
  rows.map(mapRecord).filter((r): r is HealthRecord => r !== null);
