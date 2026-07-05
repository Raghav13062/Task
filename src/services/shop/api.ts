 
import { respond, shouldCorrupt } from '@/services/core/client';
import { AppError } from '@/services/core/error';
import { Page } from '@/services/core/pagination';
import { getRawProducts, RawProduct } from '@/data/products';
import { ProductQuery } from './types';

const matches = (p: RawProduct, q: ProductQuery): boolean => {
  if (q.category && p.category !== q.category) {
    return false;
  }
  if (q.inStockOnly && !p.in_stock) {
    return false;
  }
  if (q.minRating && p.rating < q.minRating) {
    return false;
  }
  if (q.search) {
    const hay = `${p.title} ${p.brand} ${p.category}`.toLowerCase();
    if (!hay.includes(q.search.trim().toLowerCase())) {
      return false;
    }
  }
  return true;
};

const sortRaw = (rows: RawProduct[], sort: ProductQuery['sort']): RawProduct[] => {
  const by: Record<typeof sort, (a: RawProduct, b: RawProduct) => number> = {
    popular: (a, b) => b.reviews - a.reviews,
    rating: (a, b) => b.rating - a.rating,
    priceAsc: (a, b) => Number(a.price_inr) - Number(b.price_inr),
    priceDesc: (a, b) => Number(b.price_inr) - Number(a.price_inr),
  };
  return [...rows].sort(by[sort]);
};

const corrupt = (p: RawProduct): RawProduct =>
  shouldCorrupt() ? { ...p, title: '', category: 'Unknown' } : p;

export const shopApi = {
  async getProducts(query: ProductQuery): Promise<Page<RawProduct>> {
    return respond(() => {
      const filtered = sortRaw(getRawProducts().filter(p => matches(p, query)), query.sort);
      const slice = filtered.slice(query.cursor, query.cursor + query.limit).map(corrupt);
      const nextCursor = query.cursor + query.limit;
      return {
        items: slice,
        nextCursor: nextCursor < filtered.length ? nextCursor : null,
        total: filtered.length,
      };
    });
  },

  async getProduct(id: string): Promise<RawProduct> {
    return respond(() => {
      const found = getRawProducts().find(p => p.id === id);
      if (!found) {
        throw new AppError('notFound');
      }
      return found;
    });
  },
};
