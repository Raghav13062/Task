import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { AppErrorInfo } from '@/services/core/error';
import {
  defaultRecordFilters,
  HealthRecord,
  RecordFilters,
} from '@/services/records/types';
import { fetchRecords } from './thunks';

type Status = 'idle' | 'loading' | 'success' | 'error';

interface RecordsState {
  filters: RecordFilters;
  entities: Record<string, HealthRecord>;
  allIds: string[];
  status: Status;
  error: AppErrorInfo | null;
}

const initialState: RecordsState = {
  filters: defaultRecordFilters,
  entities: {},
  allIds: [],
  status: 'idle',
  error: null,
};

const recordsSlice = createSlice({
  name: 'records',
  initialState,
  reducers: {
    setFilters(state, action: PayloadAction<Partial<RecordFilters>>) {
      state.filters = { ...state.filters, ...action.payload };
    },
    resetFilters(state) {
      state.filters = defaultRecordFilters;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchRecords.pending, state => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchRecords.fulfilled, (state, action) => {
        state.entities = {};
        state.allIds = [];
        action.payload.forEach(rec => {
          state.entities[rec.id] = rec;
          state.allIds.push(rec.id);
        });
        state.status = 'success';
      })
      .addCase(fetchRecords.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.payload ?? null;
      });
  },
});

export const { setFilters, resetFilters } = recordsSlice.actions;
export default recordsSlice.reducer;
