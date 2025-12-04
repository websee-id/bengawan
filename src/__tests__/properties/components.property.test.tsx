import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { render, screen } from '@testing-library/react';
import ProductCard from '@/components/ProductCard';
import CategoryCard from '@/components/CategoryCard';
import { Product, Category } from '@/types';
import { formatPrice } from '@/utils/formatPrice';

// Arbitrary for generating valid Product objects
const productArbitrary = fc.record({
  id: fc.string({ minLength: 1, maxLength: 10 }),
  name: fc.string({ minLength: 1, maxLength: 100 }),
  price: fc.nat({ max: 100000000 }),
  image: fc.constant('/products/test.jpg'), // Use constant for image to avoid Next.js Image issues
});

// Arbitrary for generating valid Category objects
const categoryArbitrary = fc.record({
  id: fc.string({ minLength: 1, maxLength: 10 }),
  title: fc.string({ minLength: 1, maxLength: 50 }),
  subtitle: fc.string({ minLength: 1, maxLength: 100 }),
  href: fc.string({ minLength: 1, maxLength: 50 }).map(s => `/${s}`),
});

/**
 * Feature: bengawan-homepage, Property 4: Product Card Renders All Required Elements
 * Validates: Requirements 3.3
 * 
 * For any valid Product object with id, name, price, and image, the rendered ProductCard
 * SHALL contain an image element, the product name text, the formatted price, and a "Cek Produk" button.
 */
describe('ProductCard Property Tests', () => {
  it('should render all required elements for any valid product', () => {
    fc.assert(
      fc.property(productArbitrary, (product: Product) => {
        const { container, unmount } = render(<ProductCard product={product} />);
        
        // Should have an image element
        const image = container.querySelector('img');
        expect(image).toBeTruthy();
        
        // Should display product name
        const nameElement = screen.getByTestId('product-name');
        expect(nameElement.textContent).toBe(product.name);
        
        // Should display formatted price
        const priceElement = screen.getByTestId('product-price');
        expect(priceElement.textContent).toBe(formatPrice(product.price));
        
        // Should have "Cek Produk" button
        const ctaButton = screen.getByTestId('product-cta');
        expect(ctaButton.textContent).toBe('Cek Produk');
        
        unmount();
      }),
      { numRuns: 50 } // Reduced runs for component tests
    );
  });
});

/**
 * Feature: bengawan-homepage, Property 5: Category Card Renders All Required Elements
 * Validates: Requirements 4.2
 * 
 * For any valid Category object with id, title, subtitle, and href, the rendered CategoryCard
 * SHALL contain the title text, subtitle text, and a "Cek detail" button.
 */
describe('CategoryCard Property Tests', () => {
  it('should render all required elements for any valid category', () => {
    fc.assert(
      fc.property(categoryArbitrary, (category: Category) => {
        const { unmount } = render(<CategoryCard category={category} />);
        
        // Should display category title
        const titleElement = screen.getByTestId('category-title');
        expect(titleElement.textContent).toBe(category.title);
        
        // Should display subtitle
        const subtitleElement = screen.getByTestId('category-subtitle');
        expect(subtitleElement.textContent).toBe(category.subtitle);
        
        // Should have "Cek detail" button
        const ctaButton = screen.getByTestId('category-cta');
        expect(ctaButton.textContent).toBe('Cek detail');
        
        unmount();
      }),
      { numRuns: 50 }
    );
  });
});
