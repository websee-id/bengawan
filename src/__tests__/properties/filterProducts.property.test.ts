import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { filterProducts, matchesBrandFilter, matchesPriceFilter } from '@/utils/filterProducts';
import { Product, FilterState, PriceRange } from '@/types';
import { mainBrands, priceRangeOptions } from '@/data/filters';

// Arbitrary for generating valid Product objects
const brandArbitrary = fc.oneof(
  fc.constantFrom(...mainBrands),
  fc.constant('other_brand')
);

const productArbitrary = fc.record({
  id: fc.string({ minLength: 1, maxLength: 10 }),
  name: fc.string({ minLength: 1, maxLength: 100 }),
  price: fc.nat({ max: 50000000 }),
  image: fc.constant('/products/test.jpg'),
  brand: brandArbitrary,
});

const productListArbitrary = fc.array(productArbitrary, { minLength: 0, maxLength: 20 });

const brandFilterArbitrary = fc.oneof(
  fc.constant(null),
  fc.constantFrom(...mainBrands, 'other')
);

const priceRangeArbitrary: fc.Arbitrary<PriceRange> = fc.oneof(
  fc.constant(null),
  fc.constantFrom('under2m', 'under5m', 'under10m', 'under20m', 'over20m')
) as fc.Arbitrary<PriceRange>;

const filterStateArbitrary: fc.Arbitrary<FilterState> = fc.record({
  brand: brandFilterArbitrary,
  priceRange: priceRangeArbitrary,
});

/**
 * Feature: shop-page, Property 1: Brand Filter Returns Only Matching Products
 * Validates: Requirements 2.3
 */
describe('Property 1: Brand Filter Returns Only Matching Products', () => {
  it('should return only products matching the selected brand', () => {
    fc.assert(
      fc.property(productListArbitrary, brandFilterArbitrary, (products, brand) => {
        const filters: FilterState = { brand, priceRange: null };
        const result = filterProducts(products, filters);

        if (brand === null) {
          // No filter = all products
          expect(result.length).toBe(products.length);
        } else if (brand === 'other') {
          // "other" = products not in mainBrands
          result.forEach((product) => {
            expect(mainBrands.includes(product.brand.toLowerCase())).toBe(false);
          });
        } else {
          // Specific brand = only that brand
          result.forEach((product) => {
            expect(product.brand.toLowerCase()).toBe(brand.toLowerCase());
          });
        }
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Feature: shop-page, Property 2: Price Range Filter Returns Only Products Within Range
 * Validates: Requirements 3.3
 */
describe('Property 2: Price Range Filter Returns Only Products Within Range', () => {
  it('should return only products within the selected price range', () => {
    fc.assert(
      fc.property(productListArbitrary, priceRangeArbitrary, (products, priceRange) => {
        const filters: FilterState = { brand: null, priceRange };
        const result = filterProducts(products, filters);

        if (priceRange === null) {
          expect(result.length).toBe(products.length);
        } else {
          const option = priceRangeOptions.find((opt) => opt.value === priceRange);
          if (option) {
            result.forEach((product) => {
              if (priceRange === 'over20m') {
                expect(product.price).toBeGreaterThan(option.min);
              } else {
                expect(product.price).toBeGreaterThanOrEqual(option.min);
                expect(product.price).toBeLessThan(option.max);
              }
            });
          }
        }
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Feature: shop-page, Property 3: Combined Filters Return Intersection of Both Criteria
 * Validates: Requirements 5.1
 */
describe('Property 3: Combined Filters Return Intersection of Both Criteria', () => {
  it('should return only products matching both brand AND price range', () => {
    fc.assert(
      fc.property(productListArbitrary, filterStateArbitrary, (products, filters) => {
        const result = filterProducts(products, filters);

        result.forEach((product) => {
          expect(matchesBrandFilter(product, filters.brand)).toBe(true);
          expect(matchesPriceFilter(product, filters.priceRange)).toBe(true);
        });
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Feature: shop-page, Property 4: Empty Filter Returns All Products
 * Validates: Requirements 2.5, 3.6
 */
describe('Property 4: Empty Filter Returns All Products', () => {
  it('should return all products when no filters are selected', () => {
    fc.assert(
      fc.property(productListArbitrary, (products) => {
        const filters: FilterState = { brand: null, priceRange: null };
        const result = filterProducts(products, filters);

        expect(result.length).toBe(products.length);
        expect(result).toEqual(products);
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Feature: shop-page, Property 5: Filter Result is Subset of Original
 * Validates: Requirements 2.3, 3.3, 5.1
 */
describe('Property 5: Filter Result is Subset of Original', () => {
  it('should always return a subset of the original product list', () => {
    fc.assert(
      fc.property(productListArbitrary, filterStateArbitrary, (products, filters) => {
        const result = filterProducts(products, filters);

        // Result length should be <= original length
        expect(result.length).toBeLessThanOrEqual(products.length);

        // Every item in result should exist in original
        result.forEach((product) => {
          expect(products).toContainEqual(product);
        });
      }),
      { numRuns: 100 }
    );
  });
});
