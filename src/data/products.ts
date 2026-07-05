 
import { CATEGORIES } from '@/services/shop/types';

export interface RawProduct {
  id: string;
  title: string;
  category: string;
  brand: string;
  price_inr: string;
  mrp_inr: string;
  rating: number;
  reviews: number;
  in_stock: boolean;
  unit: string;
}

export const PRODUCT_COUNT = 20000;

 const rng = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
 
const NOUNS = [
  'Ashwagandha', 'Triphala', 'Brahmi', 'Neem', 'Tulsi', 'Amla', 'Shatavari',
  'Giloy', 'Turmeric', 'Moringa', 'Chyawanprash', 'Guggul', 'Arjuna', 'Manjistha',
];
const FORMS = ['Capsules', 'Tablets', 'Powder', 'Oil', 'Tonic', 'Tea', 'Juice', 'Cream'];
const BRANDS = ['Amrutam', 'Himalaya', 'Dabur', 'Patanjali', 'Kapiva', 'Baidyanath'];
const UNITS = ['60 caps', '120 caps', '100 g', '200 ml', '250 ml', '30 tabs'];

const pick = <T>(arr: T[], r: number): T => arr[Math.floor(r * arr.length)];

const buildOne = (i: number): RawProduct => {
  const r = rng(i + 1);
  const price = 120 + Math.floor(r() * 40) * 25;
   const hasDiscount = r() > 0.4;
  const mrp = hasDiscount ? Math.round(price * (1.1 + r() * 0.5)) : price;

  return {
    id: `prod_${i}`,
    title: `${pick(NOUNS, r())} ${pick(FORMS, r())}`,
    category: pick(CATEGORIES, r()),
    brand: pick(BRANDS, r()),
    price_inr: String(price),
    mrp_inr: String(mrp),
    rating: Math.round((3 + r() * 2) * 10) / 10,
    reviews: Math.floor(r() * 5000),
    in_stock: r() > 0.15,  
    unit: pick(UNITS, r()),
  };
};

let cache: RawProduct[] | null = null;

export const getRawProducts = (): RawProduct[] => {
  if (!cache) {
    cache = Array.from({ length: PRODUCT_COUNT }, (_, i) => buildOne(i));
  }
  return cache;
};
