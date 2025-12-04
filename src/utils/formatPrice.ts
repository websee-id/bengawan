/**
 * Format a number to Indonesian Rupiah format
 * @param price - The price as a number
 * @returns Formatted price string (e.g., "Rp4.250.000")
 */
export function formatPrice(price: number): string {
  if (price < 0) {
    return 'Rp0';
  }
  
  const rounded = Math.floor(price);
  const formatted = rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `Rp${formatted}`;
}
