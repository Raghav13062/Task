 

import { kv } from '@/services/storage/kv';
import { storageKeys } from '@/services/storage/keys';
import { toAppError } from '@/services/core/error';
import { logger } from '@/services/core/logger';
import { consultationApi } from './api';
import { mapDoctor, mapDoctors } from './mapper';
import { Booking, Doctor, DoctorQuery, Page, Slot } from './types';

type CachedList = { items: Doctor[]; nextCursor: number | null; total: number };

const listKey = (q: DoctorQuery): string =>
  storageKeys.cache(
    `doctors.${q.specialty ?? 'all'}.${q.gender ?? 'all'}.${q.minRating}.${q.sort}.${q.search.trim().toLowerCase()}.${q.cursor}`,
  );

export const doctorRepository = {
  async list(query: DoctorQuery): Promise<CachedList> {
    const key = listKey(query);
    try {
      const page: Page<Doctor> = await consultationApi
        .getDoctors(query)
        .then(raw => ({ ...raw, items: mapDoctors(raw.items) }));

      const result: CachedList = {
        items: page.items,
        nextCursor: page.nextCursor,
        total: page.total,
      };
      await kv.set(key, result);
      return result;
    } catch (e) {
      const cached = await kv.get<CachedList | null>(key, null);
      if (cached) {
        logger.info('doctorRepository', 'served list from cache', key);
        return cached;
      }
      throw toAppError(e);
    }
  },

  async detail(id: string): Promise<Doctor> {
    const key = storageKeys.cache(`doctor.${id}`);
    try {
      const doctor = mapDoctor(await consultationApi.getDoctor(id));
      if (!doctor) {
        throw toAppError(new Error('invalid doctor payload'));
      }
      await kv.set(key, doctor);
      return doctor;
    } catch (e) {
      const cached = await kv.get<Doctor | null>(key, null);
      if (cached) {
        return cached;
      }
      throw toAppError(e);
    }
  },

  async slots(doctorId: string): Promise<Slot[]> {
    try {
      return await consultationApi.getSlots(doctorId);
    } catch (e) {
      throw toAppError(e);
    }
  },

  async book(doctorId: string, slotId: string): Promise<Booking> {
    try {
      return await consultationApi.book(doctorId, slotId);
    } catch (e) {
      throw toAppError(e);
    }
  },
};
