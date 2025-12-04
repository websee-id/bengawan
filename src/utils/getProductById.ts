import { Product } from '@/types';
import { products } from '@/data/products';

/**
 * Get a product by its ID
 * @param id - The product ID to search for
 * @returns The product if found, null otherwise
 */
export function getProductById(id: string): Product | null {
  return products.find((product) => product.id === id) || null;
}

/**
 * Get a product by ID from a custom product list
 * @param productList - The list of products to search
 * @param id - The product ID to search for
 * @returns The product if found, null otherwise
 */
export function findProductById(productList: Product[], id: string): Product | null {
  return productList.find((product) => product.id === id) || null;
}
