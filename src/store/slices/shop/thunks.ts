import { createAsyncThunk } from '@reduxjs/toolkit';
import type { RootState } from '@/store';
import { env } from '@/config/env';
import { productRepository } from '@/services/shop/repository';
import { AppErrorInfo, serializeError } from '@/services/core/error';
import { kv } from '@/services/storage/kv';
import { storageKeys } from '@/services/storage/keys';
import type { CartItem, Product } from '@/services/shop/types';

type ListResult = { items: Product[]; nextCursor: number | null; total: number; reset: boolean };

export const fetchProducts = createAsyncThunk<
  ListResult,
  { reset: boolean },
  { state: RootState; rejectValue: AppErrorInfo }
>('shop/fetchProducts', async ({ reset }, { getState, rejectWithValue }) => {
  const { filters, list } = getState().shop;
  const cursor = reset ? 0 : list.nextCursor ?? 0;
  try {
    const page = await productRepository.list({ ...filters, cursor, limit: env.pageSize });
    return { ...page, reset };
  } catch (e) {
    return rejectWithValue(serializeError(e));
  }
});

export const fetchProductDetail = createAsyncThunk<
  Product,
  string,
  { rejectValue: AppErrorInfo }
>('shop/fetchProductDetail', async (id, { rejectWithValue }) => {
  try {
    return await productRepository.detail(id);
  } catch (e) {
    return rejectWithValue(serializeError(e));
  }
});

export const restoreShop = createAsyncThunk<{ cart: CartItem[]; wishlist: string[] }>(
  'shop/restore',
  async () => {
    const [cart, wishlist] = await Promise.all([
      kv.get<CartItem[]>(storageKeys.cart, []),
      kv.get<string[]>(storageKeys.wishlist, []),
    ]);
    return { cart, wishlist };
  },
);
