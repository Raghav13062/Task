import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { AppErrorInfo } from '@/services/core/error';
import {
  CartItem,
  defaultProductFilters,
  Product,
  ProductFilters,
} from '@/services/shop/types';
import { fetchProductDetail, fetchProducts, restoreShop } from './thunks';

type ListStatus = 'idle' | 'loading' | 'loadingMore' | 'success' | 'error';
type Status = 'idle' | 'loading' | 'success' | 'error';

interface ShopState {
  filters: ProductFilters;
  entities: Record<string, Product>;
  list: {
    ids: string[];
    nextCursor: number | null;
    total: number;
    status: ListStatus;
    error: AppErrorInfo | null;
  };
  detail: { status: Status; error: AppErrorInfo | null };
  cart: CartItem[];
  wishlist: string[];
}

const initialState: ShopState = {
  filters: defaultProductFilters,
  entities: {},
  list: { ids: [], nextCursor: null, total: 0, status: 'idle', error: null },
  detail: { status: 'idle', error: null },
  cart: [],
  wishlist: [],
};

const MAX_QTY = 10;

const shopSlice = createSlice({
  name: 'shop',
  initialState,
  reducers: {
    setFilters(state, action: PayloadAction<Partial<ProductFilters>>) {
      state.filters = { ...state.filters, ...action.payload };
    },
    resetFilters(state) {
      state.filters = defaultProductFilters;
    },

    addToCart(state, action: PayloadAction<Product>) {
      const p = action.payload;
      const line = state.cart.find(i => i.productId === p.id);
      if (line) {
        line.qty = Math.min(MAX_QTY, line.qty + 1);
      } else {
        state.cart.push({ productId: p.id, title: p.title, priceInr: p.priceInr, qty: 1 });
      }
    },
    setQty(state, action: PayloadAction<{ productId: string; qty: number }>) {
      const line = state.cart.find(i => i.productId === action.payload.productId);
      if (!line) {
        return;
      }
      const qty = Math.max(0, Math.min(MAX_QTY, action.payload.qty));
      if (qty === 0) {
        state.cart = state.cart.filter(i => i.productId !== action.payload.productId);
      } else {
        line.qty = qty;
      }
    },
    removeFromCart(state, action: PayloadAction<string>) {
      state.cart = state.cart.filter(i => i.productId !== action.payload);
    },
    clearCart(state) {
      state.cart = [];
    },

    toggleWishlist(state, action: PayloadAction<string>) {
      const id = action.payload;
      state.wishlist = state.wishlist.includes(id)
        ? state.wishlist.filter(w => w !== id)
        : [...state.wishlist, id];
    },
  },
  extraReducers: builder => {
    builder
      .addCase(restoreShop.fulfilled, (state, action) => {
        state.cart = action.payload.cart;
        state.wishlist = action.payload.wishlist;
      })

      .addCase(fetchProducts.pending, (state, action) => {
        state.list.status = action.meta.arg.reset ? 'loading' : 'loadingMore';
        state.list.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        const { items, nextCursor, total, reset } = action.payload;
        items.forEach(p => {
          state.entities[p.id] = p;
        });
        const ids = items.map(p => p.id);
        state.list.ids = reset ? ids : [...state.list.ids, ...ids];
        state.list.nextCursor = nextCursor;
        state.list.total = total;
        state.list.status = 'success';
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.list.status = 'error';
        state.list.error = action.payload ?? null;
      })

      .addCase(fetchProductDetail.pending, state => {
        state.detail.status = 'loading';
        state.detail.error = null;
      })
      .addCase(fetchProductDetail.fulfilled, (state, action) => {
        state.entities[action.payload.id] = action.payload;
        state.detail.status = 'success';
      })
      .addCase(fetchProductDetail.rejected, (state, action) => {
        state.detail.status = 'error';
        state.detail.error = action.payload ?? null;
      });
  },
});

export const {
  setFilters,
  resetFilters,
  addToCart,
  setQty,
  removeFromCart,
  clearCart,
  toggleWishlist,
} = shopSlice.actions;
export default shopSlice.reducer;
