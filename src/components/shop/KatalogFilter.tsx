'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { brandOptions } from '@/data/filters';

interface KatalogFilterProps {
  selectedBrand: string | null;
  onBrandChange: (brand: string | null) => void;
}

export default function KatalogFilter({ selectedBrand, onBrandChange }: KatalogFilterProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  const handleBrandClick = (brandValue: string) => {
    if (selectedBrand === brandValue) {
      onBrandChange(null); // Deselect if already selected
    } else {
      onBrandChange(brandValue);
    }
  };

  return (
    <div className="border-b border-gray-200 pb-4">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center justify-between w-full py-2 text-left min-h-[44px]"
      >
        <span className="font-medium text-gray-900">Katalog</span>
        {isExpanded ? (
          <ChevronUp size={20} className="text-gray-500" />
        ) : (
          <ChevronDown size={20} className="text-gray-500" />
        )}
      </button>

      {isExpanded && (
        <div className="mt-2 space-y-1">
          {brandOptions.map((brand) => (
            <button
              key={brand.id}
              onClick={() => handleBrandClick(brand.value)}
              className={`filter-item ${
                selectedBrand === brand.value
                  ? 'bg-blue-50 text-[#172D9D] font-medium'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {brand.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
