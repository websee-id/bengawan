import KatalogFilter from './KatalogFilter';
import PriceRangeFilter from './PriceRangeFilter';
import { FilterState, PriceRange } from '@/types';

interface SidebarProps {
  filters: FilterState;
  onBrandChange: (brand: string | null) => void;
  onPriceRangeChange: (range: PriceRange) => void;
}

export default function Sidebar({ filters, onBrandChange, onPriceRangeChange }: SidebarProps) {
  return (
    <aside className="w-full md:w-56 lg:w-64 shrink-0">
      <div className="bg-white rounded-lg p-3 sm:p-4 shadow-sm">
        <KatalogFilter
          selectedBrand={filters.brand}
          onBrandChange={onBrandChange}
        />
        <PriceRangeFilter
          selectedRange={filters.priceRange}
          onRangeChange={onPriceRangeChange}
        />
      </div>
    </aside>
  );
}
