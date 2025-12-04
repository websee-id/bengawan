import { Product, FilterState, PriceRange } from '@/types';
import { mainBrands, priceRangeOptions } from '@/data/filters';

/**
 * Get price range bounds for a given price range value
 */
export function getPriceRangeBounds(priceRange: PriceRange): { min: number; max: number } | null {
  if (!priceRange) return null;
  const option = priceRangeOptions.find((opt) => opt.value === priceRange);
  return option ? { min: option.min, max: option.max } : null;
}

/**
 * Check if a product matches the brand filter
 */
export function matchesBrandFilter(product: Product, brand: string | null): boolean {
  if (!brand) return true;
  
  if (brand === 'other') {
    return !mainBrands.includes(product.brand.toLowerCase());
  }
  
  return product.brand.toLowerCase() === brand.toLowerCase();
}

/**
 * Check if a product matches the price range filter
 */
export function matchesPriceFilter(product: Product, priceRange: PriceRange): boolean {
  if (!priceRange) return true;
  
  const bounds = getPriceRangeBounds(priceRange);
  if (!bounds) return true;
  
  if (priceRange === 'over20m') {
    return product.price > bounds.min;
  }
  
  return product.price >= bounds.min && product.price < bounds.max;
}

/**
 * Filter products based on brand and price range filters
 */
export function filterProducts(products: Product[], filters: FilterState): Product[] {
  return products.filter((product) => {
    const matchesBrand = matchesBrandFilter(product, filters.brand);
    const matchesPrice = matchesPriceFilter(product, filters.priceRange);
    return matchesBrand && matchesPrice;
  });
}
