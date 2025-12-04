'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  { id: 1, title: 'Promo Laptop Terbaru', bg: 'bg-gray-300' },
  { id: 2, title: 'Diskon Akhir Tahun', bg: 'bg-gray-400' },
  { id: 3, title: 'Gaming Laptop Sale', bg: 'bg-gray-500' },
];

/**
 * Calculate previous slide index with wrap-around
 */
export function getPrevIndex(current: number, total: number): number {
  return (current - 1 + total) % total;
}

/**
 * Calculate next slide index with wrap-around
 */
export function getNextIndex(current: number, total: number): number {
  return (current + 1) % total;
}

export default function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const goToPrev = () => {
    setCurrentSlide(getPrevIndex(currentSlide, slides.length));
  };

  const goToNext = () => {
    setCurrentSlide(getNextIndex(currentSlide, slides.length));
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <section className="relative w-full">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="relative overflow-hidden rounded-lg">
          {/* Slides Container */}
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {slides.map((slide) => (
              <div
                key={slide.id}
                className={`w-full flex-shrink-0 ${slide.bg} aspect-[16/6] flex items-center justify-center`}
              >
                <span className="text-white text-2xl font-semibold opacity-50">
                  {slide.title}
                </span>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={goToPrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-lg shadow-lg transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Previous slide"
          >
            <ChevronLeft size={24} className="text-gray-800" />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-lg shadow-lg transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Next slide"
          >
            <ChevronRight size={24} className="text-gray-800" />
          </button>

          {/* Pagination Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center`}
                aria-label={`Go to slide ${index + 1}`}
              >
                <span
                  className={`w-3 h-3 rounded-full ${
                    index === currentSlide ? 'bg-white' : 'bg-white/50'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
