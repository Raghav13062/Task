 
const PREFIX = 'amrutam.v1';

export const storageKeys = {
  cache: (scope: string) => `${PREFIX}.cache.${scope}`,
  cart: `${PREFIX}.cart`,
  wishlist: `${PREFIX}.wishlist`,
  syncQueue: `${PREFIX}.syncQueue`,
  themeMode: `${PREFIX}.theme.mode`,
} 
