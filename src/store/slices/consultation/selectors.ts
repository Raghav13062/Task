import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/store';

const root = (state: RootState) => state.consultation;

export const selectFilters = (state: RootState) => root(state).filters;

export const selectDoctorIds = (state: RootState) => root(state).list.ids;

 export const selectDoctorById = (state: RootState, id: string) => root(state).entities[id];

export const selectListStatus = (state: RootState) => root(state).list.status;
export const selectListError = (state: RootState) => root(state).list.error;
export const selectListTotal = (state: RootState) => root(state).list.total;
export const selectHasMore = (state: RootState) => root(state).list.nextCursor !== null;

export const selectDetailStatus = (state: RootState) => root(state).detail.status;
export const selectDetailError = (state: RootState) => root(state).detail.error;

export const selectSlotState = (state: RootState, doctorId: string) => root(state).slots[doctorId];

export const selectBookingStatus = (state: RootState) => root(state).booking.status;
export const selectBookingError = (state: RootState) => root(state).booking.error;

 
export const selectUpcomingBookings = createSelector(
  (state: RootState) => root(state).bookings,
  bookings =>
    bookings
      .filter(b => b.status !== 'cancelled' && new Date(b.startsAt).getTime() > Date.now())
      .sort((a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime()),
);
