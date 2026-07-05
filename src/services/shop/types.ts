 
export type Category =
  | 'Herbs'
  | 'Oils'
  | 'Supplements'
  | 'Teas'
  | 'Skincare'
  | 'Haircare'
  | 'Digestive'
  | 'Immunity';

export const CATEGORIES: Category[] = [
  'Herbs',
  'Oils',
  'Supplements',
  'Teas',
  'Skincare',
  'Haircare',
  'Digestive',
  'Immunity',
];

export interface Product {
  id: string;
  title: string;
  category: Category;
  brand: string;
  priceInr: number;
  mrpInr: number;
  discountPct: number; 
  rating: number;  
  reviewCount: number;
  inStock: boolean;
  unit: string;  
}

 
export type ProductSort = 'popular' | 'priceAsc' | 'priceDesc' | 'rating';

export interface ProductFilters {
  search: string;
  category: Category | null;
  inStockOnly: boolean;
  minRating: number;
  sort: ProductSort;
}

export const defaultProductFilters: ProductFilters = {
  search: '',
  category: null,
  inStockOnly: false,
  minRating: 0,
  sort: 'popular',
};

export interface ProductQuery extends ProductFilters {
  cursor: number;
  limit: number;
}
 
export interface CartItem {
  productId: string;
  title: string;
  priceInr: number;
  qty: number;
}

export type { Page } from '@/services/core/pagination';
