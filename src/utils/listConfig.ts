 
export const listPerfProps = {
  removeClippedSubviews: true,
  initialNumToRender: 8,
  maxToRenderPerBatch: 8,
  updateCellsBatchingPeriod: 50,
  windowSize: 11,
} as const;

 
export const fixedItemLayout =
  (rowHeight: number, separator: number) =>
  (_data: ArrayLike<unknown> | null | undefined, index: number) => ({
    length: rowHeight,
    offset: (rowHeight + separator) * index,
    index,
  });
