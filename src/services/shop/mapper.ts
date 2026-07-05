import { RawProduct } from '@/data/products';
import { Category, CATEGORIES, Product } from './types';

const isCategory = (v: string): v is Category => (CATEGORIES as string[]).includes(v);

export const mapProduct = (raw: RawProduct): Product | null => {
  const price = Number(raw.price_inr);
  const mrp = Number(raw.mrp_inr);

  if (!raw.id || !raw.title.trim() || !isCategory(raw.category)) {
    return null;
  }
  if (Number.isNaN(price) || Number.isNaN(mrp)) {
    return null;
  }

  const discountPct = mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;

  return {
    id: raw.id,
    title: raw.title.trim(),
    category: raw.category,
    brand: raw.brand,
    priceInr: price,
    mrpInr: mrp,
    discountPct,
    rating: raw.rating,
    reviewCount: raw.reviews,
    inStock: raw.in_stock,
    unit: raw.unit,
  };
};

export const mapProducts = (rows: RawProduct[]): Product[] =>
  rows.map(mapProduct).filter((p): p is Product => p !== null);
