import { configureStore } from '@reduxjs/toolkit';
import network from './slices/networkSlice';
import { consultationReducer } from './slices/consultation';
import { shopReducer, shopPersistence } from './slices/shop';
import { recordsReducer } from './slices/records';
import { uiReducer } from './slices/ui';

export const store = configureStore({
  reducer: {
    network,
    consultation: consultationReducer,
    shop: shopReducer,
    records: recordsReducer,
    ui: uiReducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().prepend(shopPersistence.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
