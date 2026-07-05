
export type RecordType =
  | 'Lab Report'
  | 'Prescription'
  | 'Consultation'
  | 'Vaccination'
  | 'Allergy';

export const RECORD_TYPES: RecordType[] = [
  'Lab Report',
  'Prescription',
  'Consultation',
  'Vaccination',
  'Allergy',
];

  
export interface Attachment {
  kind: 'image' | 'pdf';
  name: string;
}

export interface HealthRecord {
  id: string;
  type: RecordType;
  title: string;
  date: string; 
  provider: string;
  tags: string[];
  attachment: Attachment | null;
  notes: string;
}

export type RecordSort = 'newest' | 'oldest';

export interface RecordFilters {
  search: string;
  type: RecordType | null;
  tag: string | null;
  sort: RecordSort;
}

export const defaultRecordFilters: RecordFilters = {
  search: '',
  type: null,
  tag: null,
  sort: 'newest',
};
