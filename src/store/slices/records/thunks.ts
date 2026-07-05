import { createAsyncThunk } from '@reduxjs/toolkit';
import { recordRepository } from '@/services/records/repository';
import { AppErrorInfo, serializeError } from '@/services/core/error';
import type { HealthRecord } from '@/services/records/types';

 export const fetchRecords = createAsyncThunk<
  HealthRecord[],
  void,
  { rejectValue: AppErrorInfo }
>('records/fetchRecords', async (_arg, { rejectWithValue }) => {
  try {
    return await recordRepository.list();
  } catch (e) {
    return rejectWithValue(serializeError(e));
  }
});
