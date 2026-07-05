import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { AppErrorInfo } from '@/services/core/error';
import {
  Booking,
  defaultDoctorFilters,
  Doctor,
  DoctorFilters,
  Slot,
} from '@/services/consultation/types';
import { bookSlot, fetchDoctorDetail, fetchDoctors, fetchSlots } from './thunks';

type ListStatus = 'idle' | 'loading' | 'loadingMore' | 'success' | 'error';
type Status = 'idle' | 'loading' | 'success' | 'error';

interface SlotState {
  items: Slot[];
  status: Status;
  error: AppErrorInfo | null;
}

interface ConsultationState {
  filters: DoctorFilters;
   entities: Record<string, Doctor>;
  list: {
    ids: string[];
    nextCursor: number | null;
    total: number;
    status: ListStatus;
    error: AppErrorInfo | null;
  };
  detail: { status: Status; error: AppErrorInfo | null };
  slots: Record<string, SlotState>;
  bookings: Booking[];
  booking: { status: Status; error: AppErrorInfo | null };
}

const initialState: ConsultationState = {
  filters: defaultDoctorFilters,
  entities: {},
  list: { ids: [], nextCursor: null, total: 0, status: 'idle', error: null },
  detail: { status: 'idle', error: null },
  slots: {},
  bookings: [],
  booking: { status: 'idle', error: null },
};

const upsert = (state: ConsultationState, doctors: Doctor[]) => {
  doctors.forEach(d => {
    state.entities[d.id] = d;
  });
};

const consultationSlice = createSlice({
  name: 'consultation',
  initialState,
  reducers: {
     setFilters(state, action: PayloadAction<Partial<DoctorFilters>>) {
      state.filters = { ...state.filters, ...action.payload };
    },
    resetFilters(state) {
      state.filters = defaultDoctorFilters;
    },
    cancelBooking(state, action: PayloadAction<string>) {
      const booking = state.bookings.find(b => b.id === action.payload);
      if (!booking) {
        return;
      }
      booking.status = 'cancelled';
       const slotState = state.slots[booking.doctorId];
      const slot = slotState?.items.find(s => s.id === booking.slotId);
      if (slot) {
        slot.isBooked = false;
      }
    },

     
    confirmQueuedBooking(state, action: PayloadAction<{ pendingId: string; booking: Booking }>) {
      const idx = state.bookings.findIndex(b => b.id === action.payload.pendingId);
      if (idx >= 0) {
        state.bookings[idx] = action.payload.booking;
      } else {
        state.bookings.push(action.payload.booking);
      }
    },
 
    failQueuedBooking(state, action: PayloadAction<string>) {
      const booking = state.bookings.find(b => b.id === action.payload);
      if (booking) {
        const slot = state.slots[booking.doctorId]?.items.find(s => s.id === booking.slotId);
        if (slot) {
          slot.isBooked = false;
        }
      }
      state.bookings = state.bookings.filter(b => b.id !== action.payload);
    },
  },
  extraReducers: builder => {
    builder
       .addCase(fetchDoctors.pending, (state, action) => {
        state.list.status = action.meta.arg.reset ? 'loading' : 'loadingMore';
        state.list.error = null;
      })
      .addCase(fetchDoctors.fulfilled, (state, action) => {
        const { items, nextCursor, total, reset } = action.payload;
        upsert(state, items);
        const ids = items.map(d => d.id);
        state.list.ids = reset ? ids : [...state.list.ids, ...ids];
        state.list.nextCursor = nextCursor;
        state.list.total = total;
        state.list.status = 'success';
      })
      .addCase(fetchDoctors.rejected, (state, action) => {
        state.list.status = 'error';
        state.list.error = action.payload ?? null;
      })

      .addCase(fetchDoctorDetail.pending, state => {
        state.detail.status = 'loading';
        state.detail.error = null;
      })
      .addCase(fetchDoctorDetail.fulfilled, (state, action) => {
        upsert(state, [action.payload]);
        state.detail.status = 'success';
      })
      .addCase(fetchDoctorDetail.rejected, (state, action) => {
        state.detail.status = 'error';
        state.detail.error = action.payload ?? null;
      })

       .addCase(fetchSlots.pending, (state, action) => {
        const id = action.meta.arg;
        state.slots[id] = { items: state.slots[id]?.items ?? [], status: 'loading', error: null };
      })
      .addCase(fetchSlots.fulfilled, (state, action) => {
        state.slots[action.payload.doctorId] = {
          items: action.payload.slots,
          status: 'success',
          error: null,
        };
      })
      .addCase(fetchSlots.rejected, (state, action) => {
        const id = action.meta.arg;
        state.slots[id] = {
          items: state.slots[id]?.items ?? [],
          status: 'error',
          error: action.payload ?? null,
        };
      })

       .addCase(bookSlot.pending, state => {
        state.booking.status = 'loading';
        state.booking.error = null;
      })
      .addCase(bookSlot.fulfilled, (state, action) => {
        state.booking.status = 'success';
        const { booking } = action.payload;
        state.bookings.push(booking);
        const slot = state.slots[booking.doctorId]?.items.find(s => s.id === booking.slotId);
        if (slot) {
          slot.isBooked = true;
        }
      })
      .addCase(bookSlot.rejected, (state, action) => {
        state.booking.status = 'error';
        state.booking.error = action.payload ?? null;
      });
  },
});

export const {
  setFilters,
  resetFilters,
  cancelBooking,
  confirmQueuedBooking,
  failQueuedBooking,
} = consultationSlice.actions;
export default consultationSlice.reducer;
