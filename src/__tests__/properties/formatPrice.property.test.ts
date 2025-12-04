import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { formatPrice } from '@/utils/formatPrice';

/**
 * Feature: bengawan-homepage, Property 6: Price Formatting Produces Valid Rupiah Format
 * Validates: Requirements 7.4
 * 
 * For any non-negative integer price, the formatPrice function SHALL return a string
 * matching the pattern "Rp" followed by digits grouped by thousands with dots.
 */
describe('formatPrice property tests', () => {
  it('should always start with "Rp" prefix for any non-negative integer', () => {
    fc.assert(
      fc.property(fc.nat(), (price) => {
        const result = formatPrice(price);
        expect(result.startsWith('Rp')).toBe(true);
      }),
      { numRuns: 100 }
    );
  });

  it('should produce valid Rupiah format with dot separators for thousands', () => {
    fc.assert(
      fc.property(fc.nat(), (price) => {
        const result = formatPrice(price);
        // Remove "Rp" prefix and check format
        const numericPart = result.slice(2);
        // Should only contain digits and dots
        expect(/^[\d.]+$/.test(numericPart)).toBe(true);
        // Dots should separate groups of 3 digits (from right)
        const parts = numericPart.split('.');
        // First part can be 1-3 digits, rest should be exactly 3
        if (parts.length > 1) {
          expect(parts[0].length).toBeGreaterThanOrEqual(1);
          expect(parts[0].length).toBeLessThanOrEqual(3);
          for (let i = 1; i < parts.length; i++) {
            expect(parts[i].length).toBe(3);
          }
        }
      }),
      { numRuns: 100 }
    );
  });

  it('should preserve the numeric value when dots are removed', () => {
    fc.assert(
      fc.property(fc.nat(), (price) => {
        const result = formatPrice(price);
        const numericPart = result.slice(2).replace(/\./g, '');
        expect(parseInt(numericPart, 10)).toBe(price);
      }),
      { numRuns: 100 }
    );
  });

  it('should handle negative numbers by returning Rp0', () => {
    fc.assert(
      fc.property(fc.integer({ min: -1000000, max: -1 }), (price) => {
        const result = formatPrice(price);
        expect(result).toBe('Rp0');
      }),
      { numRuns: 100 }
    );
  });
});
