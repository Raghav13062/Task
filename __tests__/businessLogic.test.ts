import { calculateTotal, checkSlotConflict } from '../../src/utils/businessLogic';

describe('Business Logic Utility Functions', () => {
  describe('calculateTotal', () => {
    it('calculates the correct total for a given cart', () => {
      const cart = [
        { price: 100, quantity: 2 },
        { price: 50, quantity: 1 },
      ];
      expect(calculateTotal(cart)).toBe(250);
    });

    it('returns 0 for an empty cart', () => {
      expect(calculateTotal([])).toBe(0);
    });
  });

  describe('checkSlotConflict', () => {
    it('returns true if the slot is already booked', () => {
      const bookedSlots = ['slot-1', 'slot-2'];
      expect(checkSlotConflict('slot-1', bookedSlots)).toBe(true);
    });

    it('returns false if the slot is available', () => {
      const bookedSlots = ['slot-1', 'slot-2'];
      expect(checkSlotConflict('slot-3', bookedSlots)).toBe(false);
    });
  });
});
