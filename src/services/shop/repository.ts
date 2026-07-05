 
import { kv } from '@/services/storage/kv';
import { storageKeys } from '@/services/storage/keys';
import { toAppError } from '@/services/core/error';
import { logger } from '@/services/core/logger';
import { shopApi } from './api';
import { mapProduct, mapProducts } from './mapper';
import { Product, ProductQuery } from './types';

type CachedList = { items: Product[]; nextCursor: number | null; total: number };

const listKey = (q: ProductQuery): string =>
  storageKeys.cache(
    `products.${q.category ?? 'all'}.${q.inStockOnly ? 'stock' : 'any'}.${q.minRating}.${q.sort}.${q.search.trim().toLowerCase()}.${q.cursor}`,
  );

export const productRepository = {
  async list(query: ProductQuery): Promise<CachedList> {
    const key = listKey(query);
    try {
      const page = await shopApi.getProducts(query);
      const result: CachedList = {
        items: mapProducts(page.items),
        nextCursor: page.nextCursor,
        total: page.total,
      };
      await kv.set(key, result);
      return result;
    } catch (e) {
      const cached = await kv.get<CachedList | null>(key, null);
      if (cached) {
        logger.info('productRepository', 'served list from cache', key);
        return cached;
      }
      throw toAppError(e);
    }
  },

  async detail(id: string): Promise<Product> {
    const key = storageKeys.cache(`product.${id}`);
    try {
      const product = mapProduct(await shopApi.getProduct(id));
      if (!product) {
        throw toAppError(new Error('invalid product payload'));
      }
      await kv.set(key, product);
      return product;
    } catch (e) {
      const cached = await kv.get<Product | null>(key, null);
      if (cached) {
        return cached;
      }
      throw toAppError(e);
    }
  },
};
