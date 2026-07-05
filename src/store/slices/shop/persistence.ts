import { createListenerMiddleware, isAnyOf } from '@reduxjs/toolkit';
import type { RootState } from '@/store';
import { kv } from '@/services/storage/kv';
import { storageKeys } from '@/services/storage/keys';
import { addToCart, clearCart, removeFromCart, setQty, toggleWishlist } from './shopSlice';

 
export const shopPersistence = createListenerMiddleware();

shopPersistence.startListening({
  matcher: isAnyOf(addToCart, setQty, removeFromCart, clearCart, toggleWishlist),
  effect: async (_action, api) => {
    const { shop } = api.getState() as RootState;
    await Promise.all([
      kv.set(storageKeys.cart, shop.cart),
      kv.set(storageKeys.wishlist, shop.wishlist),
    ]);
  },
});
