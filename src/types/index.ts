export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number; // Harga asli sebelum diskon
  image: string;
  brand: string;
  description?: string;
  images?: string[];
  stock?: 'available' | 'limited' | 'out';
  shopeeUrl?: string;
  tokopediaUrl?: string;
  whatsappMessage?: string;
  isDiscount?: boolean; // Flag untuk produk diskon
}

export type PriceRange =
  | 'under2m'
  | 'under5m'
  | 'under10m'
  | 'under20m'
  | 'over20m'
  | null;

export interface FilterState {
  brand: string | null;
  priceRange: PriceRange;
}

export interface BrandOption {
  id: string;
  label: string;
  value: string;
}

export interface PriceRangeOption {
  id: string;
  label: string;
  value: PriceRange;
  min: number;
  max: number;
}

export interface Category {
  id: string;
  title: string;
  subtitle: string;
  href: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: string;
  handle: string;
  href: string;
}
