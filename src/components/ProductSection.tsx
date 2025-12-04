'use client';

import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from './ProductCard';
import { products } from '@/data/products';

export default function ProductSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 220; // Approximate card width + gap
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Produk Terbaru</h2>
          <a
            href="/products"
            className="text-[#172D9D] hover:underline text-sm font-medium"
          >
            Lihat Semua
          </a>
        </div>

        {/* Product Carousel */}
        <div className="relative">
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto scrollbar-hide pb-4 snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {products.map((product) => (
              <div
                key={product.id}
                className="flex-shrink-0 w-[calc(50%-8px)] md:w-[calc(25%-12px)] snap-start"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          {/* Navigation Arrows with Dividers */}
          <div className="flex items-center justify-center gap-4 mt-4">
            <div className="flex-1 h-px bg-gray-300"></div>
            <div className="flex gap-2">
              <button
                onClick={() => scroll('left')}
                className="bg-white border border-gray-300 hover:bg-gray-50 p-2 rounded-lg transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="Previous products"
              >
                <ChevronLeft size={20} className="text-gray-600" />
              </button>
              <button
                onClick={() => scroll('right')}
                className="bg-[#172D9D] hover:bg-blue-700 p-2 rounded-lg transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="Next products"
              >
                <ChevronRight size={20} className="text-white" />
              </button>
            </div>
            <div className="flex-1 h-px bg-gray-300"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
