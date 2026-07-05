import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/store';
import { buildTimeline, collectTags } from '@/services/records/timeline';

const root = (state: RootState) => state.records;

export const selectRecordFilters = (state: RootState) => root(state).filters;
export const selectRecordsStatus = (state: RootState) => root(state).status;
export const selectRecordsError = (state: RootState) => root(state).error;
export const selectRecordById = (state: RootState, id: string) => root(state).entities[id];

const selectAllRecords = createSelector(
  (state: RootState) => root(state).entities,
  (state: RootState) => root(state).allIds,
  (entities, ids) => ids.map(id => entities[id]),
);

 
export const selectTimelineSections = createSelector(
  selectAllRecords,
  selectRecordFilters,
  (records, filters) => buildTimeline(records, filters),
);

export const selectAllTags = createSelector(selectAllRecords, records => collectTags(records));

export const selectRecordCount = (state: RootState) => root(state).allIds.length;
