'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getPrevIndex, getNextIndex } from '@/components/HeroBanner';

interface ImageGalleryProps {
  images: string[];
  productName: string;
}

export default function ImageGallery({ images, productName }: ImageGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imgError, setImgError] = useState(false);

  const hasMultipleImages = images.length > 1;

  const goToPrev = () => {
    setCurrentIndex(getPrevIndex(currentIndex, images.length));
    setImgError(false);
  };

  const goToNext = () => {
    setCurrentIndex(getNextIndex(currentIndex, images.length));
    setImgError(false);
  };

  return (
    <div className="relative w-full">
      <div className="relative aspect-[4/3] bg-gray-200 rounded-lg overflow-hidden">
        {imgError ? (
          <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-lg">
            No Image
          </div>
        ) : (
          <Image
            src={images[currentIndex]}
            alt={`${productName} - Image ${currentIndex + 1}`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            onError={() => setImgError(true)}
            priority
          />
        )}

        {/* Navigation Arrows - Only show if multiple images */}
        {hasMultipleImages && (
          <>
            <button
              onClick={goToPrev}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-lg shadow-lg transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Previous image"
            >
              <ChevronLeft size={24} className="text-gray-800" />
            </button>
            <button
              onClick={goToNext}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-lg shadow-lg transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Next image"
            >
              <ChevronRight size={24} className="text-gray-800" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
