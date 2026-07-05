 
import { monthYearKey } from '@/utils/date';
import { HealthRecord, RecordFilters } from './types';

export interface TimelineSection {
  title: string;  
  data: string[]; 
}

const matches = (r: HealthRecord, f: RecordFilters): boolean => {
  if (f.type && r.type !== f.type) {
    return false;
  }
  if (f.tag && !r.tags.includes(f.tag)) {
    return false;
  }
  if (f.search) {
    const hay = `${r.title} ${r.provider} ${r.tags.join(' ')}`.toLowerCase();
    if (!hay.includes(f.search.trim().toLowerCase())) {
      return false;
    }
  }
  return true;
};

export const buildTimeline = (records: HealthRecord[], filters: RecordFilters): TimelineSection[] => {
  const filtered = records.filter(r => matches(r, filters));

  filtered.sort((a, b) => {
    const diff = new Date(b.date).getTime() - new Date(a.date).getTime();
    return filters.sort === 'newest' ? diff : -diff;
  });

   const order: string[] = [];
  const byMonth: Record<string, string[]> = {};
  filtered.forEach(r => {
    const key = monthYearKey(r.date);
    if (!byMonth[key]) {
      byMonth[key] = [];
      order.push(key);
    }
    byMonth[key].push(r.id);
  });

  return order.map(title => ({ title, data: byMonth[title] }));
};

export const collectTags = (records: HealthRecord[]): string[] =>
  Array.from(new Set(records.flatMap(r => r.tags))).sort();
