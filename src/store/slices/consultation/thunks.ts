import { createAsyncThunk } from '@reduxjs/toolkit';
import type { RootState } from '@/store';
import { env } from '@/config/env';
import { doctorRepository } from '@/services/consultation/repository';
import { AppErrorInfo, serializeError } from '@/services/core/error';
import { syncQueue } from '@/services/sync/queue';
import type { Booking, Doctor, Slot } from '@/services/consultation/types';

type ListResult = { items: Doctor[]; nextCursor: number | null; total: number; reset: boolean };

 
export const fetchDoctors = createAsyncThunk<
  ListResult,
  { reset: boolean },
  { state: RootState; rejectValue: AppErrorInfo }
>('consultation/fetchDoctors', async ({ reset }, { getState, rejectWithValue }) => {
  const { filters, list } = getState().consultation;
  const cursor = reset ? 0 : list.nextCursor ?? 0;

  try {
    const page = await doctorRepository.list({ ...filters, cursor, limit: env.pageSize });
    return { ...page, reset };
  } catch (e) {
    return rejectWithValue(serializeError(e));
  }
});

export const fetchDoctorDetail = createAsyncThunk<
  Doctor,
  string,
  { rejectValue: AppErrorInfo }
>('consultation/fetchDoctorDetail', async (id, { rejectWithValue }) => {
  try {
    return await doctorRepository.detail(id);
  } catch (e) {
    return rejectWithValue(serializeError(e));
  }
});

export const fetchSlots = createAsyncThunk<
  { doctorId: string; slots: Slot[] },
  string,
  { rejectValue: AppErrorInfo }
>('consultation/fetchSlots', async (doctorId, { rejectWithValue }) => {
  try {
    return { doctorId, slots: await doctorRepository.slots(doctorId) };
  } catch (e) {
    return rejectWithValue(serializeError(e));
  }
});
 
export const bookSlot = createAsyncThunk<
  { booking: Booking; queued: boolean },
  { doctorId: string; slotId: string; startsAt: string },
  { state: RootState; rejectValue: AppErrorInfo }
>('consultation/bookSlot', async ({ doctorId, slotId, startsAt }, { getState, rejectWithValue }) => {
  const { isOnline } = getState().network;

  if (!isOnline) {
    const createdAt = new Date().toISOString();
    const queueId = `q_${slotId}_${new Date(createdAt).getTime()}`;
    await syncQueue.enqueue({ id: queueId, doctorId, slotId, startsAt, createdAt, attempts: 0 });
    const booking: Booking = { id: queueId, doctorId, slotId, startsAt, status: 'pending', createdAt };
    return { booking, queued: true };
  }

  try {
    const booking = await doctorRepository.book(doctorId, slotId);
    return { booking, queued: false };
  } catch (e) {
    return rejectWithValue(serializeError(e));
  }
});
