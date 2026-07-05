export { default as consultationReducer } from './consultationSlice';
export {
  setFilters,
  resetFilters,
  cancelBooking,
  confirmQueuedBooking,
  failQueuedBooking,
} from './consultationSlice';
export { fetchDoctors, fetchDoctorDetail, fetchSlots, bookSlot } from './thunks';
export * from './selectors';
