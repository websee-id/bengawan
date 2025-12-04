'use client';

import { useState, useMemo } from 'react';
import Sidebar from './Sidebar';
import ProductGrid from './ProductGrid';
import { products } from '@/data/products';
import { filterProducts } from '@/utils/filterProducts';
import { FilterState, PriceRange } from '@/types';

export default function ShopContent() {
  const [filters, setFilters] = useState<FilterState>({
    brand: null,
    priceRange: null,
  });

  const filteredProducts = useMemo(() => {
    return filterProducts(products, filters);
  }, [filters]);

  const handleBrandChange = (brand: string | null) => {
    setFilters((prev) => ({ ...prev, brand }));
  };

  const handlePriceRangeChange = (priceRange: PriceRange) => {
    setFilters((prev) => ({ ...prev, priceRange }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-6">
        <Sidebar
          filters={filters}
          onBrandChange={handleBrandChange}
          onPriceRangeChange={handlePriceRangeChange}
        />
        <ProductGrid products={filteredProducts} />
      </div>
    </div>
  );
}
