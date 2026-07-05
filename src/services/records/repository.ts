import { kv } from '@/services/storage/kv';
import { storageKeys } from '@/services/storage/keys';
import { toAppError } from '@/services/core/error';
import { logger } from '@/services/core/logger';
import { recordsApi } from './api';
import { mapRecords } from './mapper';
import { HealthRecord } from './types';

const CACHE_KEY = storageKeys.cache('records.all');

export const recordRepository = {
  async list(): Promise<HealthRecord[]> {
    try {
      const records = mapRecords(await recordsApi.getRecords());
      await kv.set(CACHE_KEY, records);
      return records;
    } catch (e) {
      const cached = await kv.get<HealthRecord[] | null>(CACHE_KEY, null);
      if (cached) {
        logger.info('recordRepository', 'served records from cache');
        return cached;
      }
      throw toAppError(e);
    }
  },
};
