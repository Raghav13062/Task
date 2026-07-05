 
export interface Page<T> {
  items: T[];
  nextCursor: number | null;
  total: number;
}
