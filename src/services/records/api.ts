 

import { respond, shouldCorrupt } from '@/services/core/client';
import { getRawRecords, RawRecord } from '@/data/records';

const corrupt = (rec: RawRecord): RawRecord =>
  shouldCorrupt() ? { ...rec, title: '', type: 'Unknown' } : rec;

export const recordsApi = {
  async getRecords(): Promise<RawRecord[]> {
    return respond(() => getRawRecords().map(corrupt));
  },
};
