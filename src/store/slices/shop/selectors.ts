import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/store';

const root = (state: RootState) => state.shop;

export const selectProductFilters = (state: RootState) => root(state).filters;
export const selectProductIds = (state: RootState) => root(state).list.ids;
export const selectProductById = (state: RootState, id: string) => root(state).entities[id];

export const selectProductListStatus = (state: RootState) => root(state).list.status;
export const selectProductListError = (state: RootState) => root(state).list.error;
export const selectProductListTotal = (state: RootState) => root(state).list.total;
export const selectProductHasMore = (state: RootState) => root(state).list.nextCursor !== null;

export const selectProductDetailStatus = (state: RootState) => root(state).detail.status;
export const selectProductDetailError = (state: RootState) => root(state).detail.error;

 export const selectCart = (state: RootState) => root(state).cart;

export const selectCartCount = createSelector(selectCart, cart =>
  cart.reduce((n, item) => n + item.qty, 0),
);

export const selectCartSubtotal = createSelector(selectCart, cart =>
  cart.reduce((sum, item) => sum + item.priceInr * item.qty, 0),
);

 export const selectWishlist = (state: RootState) => root(state).wishlist;
export const selectIsWishlisted = (state: RootState, id: string) =>
  root(state).wishlist.includes(id);
