import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { findProductById } from '@/utils/getProductById';
import { Product } from '@/types';

// Arbitrary for generating valid Product objects
const productArbitrary = fc.record({
  id: fc.string({ minLength: 1, maxLength: 10 }),
  name: fc.string({ minLength: 1, maxLength: 100 }),
  price: fc.nat({ max: 50000000 }),
  image: fc.constant('/products/test.jpg'),
  brand: fc.constantFrom('asus', 'lenovo', 'hp', 'acer', 'dell'),
  description: fc.option(fc.string({ minLength: 1, maxLength: 200 })),
  stock: fc.option(fc.constantFrom('available', 'limited', 'out')),
});

const productListArbitrary = fc.array(productArbitrary, { minLength: 1, maxLength: 20 });

/**
 * Feature: product-detail, Property 1: Product Lookup Returns Correct Product
 * Validates: Requirements 5.1, 5.2
 */
describe('Property 1: Product Lookup Returns Correct Product', () => {
  it('should return the correct product when ID exists in list', () => {
    fc.assert(
      fc.property(productListArbitrary, (products) => {
        // Pick a random product from the list
        const randomIndex = Math.floor(Math.random() * products.length);
        const targetProduct = products[randomIndex];
        
        const result = findProductById(products as Product[], targetProduct.id);
        
        // Should find the product
        expect(result).not.toBeNull();
        expect(result?.id).toBe(targetProduct.id);
      }),
      { numRuns: 100 }
    );
  });

  it('should return null when ID does not exist in list', () => {
    fc.assert(
      fc.property(
        productListArbitrary,
        fc.string({ minLength: 20, maxLength: 30 }), // ID that won't exist
        (products, nonExistentId) => {
          // Ensure the ID doesn't exist in the list
          const exists = products.some((p) => p.id === nonExistentId);
          if (exists) return; // Skip this case
          
          const result = findProductById(products as Product[], nonExistentId);
          
          expect(result).toBeNull();
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should return first matching product when duplicates exist', () => {
    fc.assert(
      fc.property(productArbitrary, (product) => {
        // Create list with duplicate IDs
        const products = [
          { ...product, name: 'First' },
          { ...product, name: 'Second' },
        ] as Product[];
        
        const result = findProductById(products, product.id);
        
        expect(result).not.toBeNull();
        expect(result?.name).toBe('First');
      }),
      { numRuns: 100 }
    );
  });

  it('should return null for empty product list', () => {
    fc.assert(
      fc.property(fc.string({ minLength: 1, maxLength: 10 }), (id) => {
        const result = findProductById([], id);
        expect(result).toBeNull();
      }),
      { numRuns: 100 }
    );
  });
});
