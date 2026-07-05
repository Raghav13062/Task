

import { respond, shouldCorrupt } from '@/services/core/client';
import { AppError } from '@/services/core/error';
import { getRawDoctors, RawDoctor } from '@/data/doctors';
import { Booking, DoctorQuery, Page, Slot } from './types';

const takenSlots = new Set<string>();
const matches = (d: RawDoctor, q: DoctorQuery): boolean => {
  if (q.specialty && d.specialty !== q.specialty) {
    return false;
  }
  if (q.gender && d.gender !== q.gender) {
    return false;
  }
  if (q.minRating && d.rating < q.minRating) {
    return false;
  }
  if (q.search) {
    const hay = `${d.full_name} ${d.specialty} ${d.city}`.toLowerCase();
    if (!hay.includes(q.search.trim().toLowerCase())) {
      return false;
    }
  }
  return true;
};

const sortRaw = (rows: RawDoctor[], sort: DoctorQuery['sort']): RawDoctor[] => {
  const by: Record<typeof sort, (a: RawDoctor, b: RawDoctor) => number> = {
    rating: (a, b) => b.rating - a.rating,
    experience: (a, b) => b.experience_years - a.experience_years,
    feeAsc: (a, b) => Number(a.fee_inr) - Number(b.fee_inr),
    feeDesc: (a, b) => Number(b.fee_inr) - Number(a.fee_inr),
  };
  return [...rows].sort(by[sort]);
};


const corrupt = (d: RawDoctor): RawDoctor =>
  shouldCorrupt() ? { ...d, full_name: '', specialty: 'Unknown' } : d;

export const consultationApi = {
  async getDoctors(query: DoctorQuery): Promise<Page<RawDoctor>> {
    return respond(() => {
      const filtered = sortRaw(getRawDoctors().filter(d => matches(d, query)), query.sort);
      const slice = filtered.slice(query.cursor, query.cursor + query.limit).map(corrupt);
      const nextCursor = query.cursor + query.limit;
      return {
        items: slice,
        nextCursor: nextCursor < filtered.length ? nextCursor : null,
        total: filtered.length,
      };
    });
  },

  async getDoctor(id: string): Promise<RawDoctor> {
    return respond(() => {
      const found = getRawDoctors().find(d => d.id === id);
      if (!found) {
        throw new AppError('notFound');
      }
      return found;
    });
  },

  async getSlots(doctorId: string): Promise<Slot[]> {
    return respond(() => buildSlots(doctorId));
  },

  async book(doctorId: string, slotId: string): Promise<Booking> {
    return respond(() => {
      const slot = buildSlots(doctorId).find(s => s.id === slotId);
      if (!slot) {
        throw new AppError('notFound');
      }
      if (new Date(slot.startsAt).getTime() < Date.now()) {
        throw new AppError('validation', 'This slot has already passed.');
      }
      if (slot.isBooked || takenSlots.has(slotId)) {
        throw new AppError('conflict', 'That slot was just taken. Pick another.');
      }
      takenSlots.add(slotId);
      return {
        id: `bk_${slotId}`,
        doctorId,
        slotId,
        startsAt: slot.startsAt,
        status: 'confirmed',
        createdAt: new Date().toISOString(),
      };
    });
  },
};

const HOURS = [9, 11, 14, 17];
const buildSlots = (doctorId: string): Slot[] => {
  const seed = [...doctorId].reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const start = new Date();
  start.setHours(0, 0, 0, 0);

  const slots: Slot[] = [];
  for (let day = 0; day < 7; day++) {
    HOURS.forEach((hour, idx) => {
      const when = new Date(start);
      when.setDate(start.getDate() + day);
      when.setHours(hour);
      const n = day * HOURS.length + idx;
      slots.push({
        id: `${doctorId}_slot_${n}`,
        doctorId,
        startsAt: when.toISOString(),
        durationMins: 30,
        isBooked: (seed + n) % 4 === 0,
      });
    });
  }
  return slots;
};
