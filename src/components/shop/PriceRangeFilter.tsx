'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { priceRangeOptions } from '@/data/filters';
import { PriceRange } from '@/types';

interface PriceRangeFilterProps {
  selectedRange: PriceRange;
  onRangeChange: (range: PriceRange) => void;
}

export default function PriceRangeFilter({ selectedRange, onRangeChange }: PriceRangeFilterProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  const handleRangeClick = (rangeValue: PriceRange) => {
    if (selectedRange === rangeValue) {
      onRangeChange(null); // Deselect if already selected
    } else {
      onRangeChange(rangeValue);
    }
  };

  return (
    <div className="pb-4">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center justify-between w-full py-2 text-left min-h-[44px]"
      >
        <span className="font-medium text-gray-900">Range Harga</span>
        {isExpanded ? (
          <ChevronUp size={20} className="text-gray-500" />
        ) : (
          <ChevronDown size={20} className="text-gray-500" />
        )}
      </button>

      {isExpanded && (
        <div className="mt-2 space-y-2">
          {priceRangeOptions.map((range) => (
            <button
              key={range.id}
              onClick={() => handleRangeClick(range.value)}
              className={`btn-filter ${
                selectedRange === range.value
                  ? 'bg-[#172D9D] text-white border-[#172D9D]'
                  : 'bg-white text-gray-600 border-gray-300 hover:border-gray-400'
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
