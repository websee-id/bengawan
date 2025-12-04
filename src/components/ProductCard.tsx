'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Product } from '@/types';
import { formatPrice } from '@/utils/formatPrice';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="card flex flex-col min-w-[160px] sm:min-w-[200px]">
      {/* Product Image */}
      <div className="relative aspect-[4/3] bg-gray-200">
        {imgError ? (
          <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-sm">
            No Image
          </div>
        ) : (
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 50vw, 25vw"
            onError={() => setImgError(true)}
          />
        )}
      </div>
      
      {/* Product Info */}
      <div className="p-2 sm:p-3 flex flex-col gap-1 sm:gap-2 flex-1">
        <h3 
          className="text-xs sm:text-sm font-medium text-gray-800 line-clamp-2"
          data-testid="product-name"
        >
          {product.name}
        </h3>
        <p 
          className="text-xs sm:text-sm font-bold text-gray-900"
          data-testid="product-price"
        >
          {formatPrice(product.price)}
        </p>
        <a
          href={`/product/${product.id}`}
          className="btn-primary mt-auto"
          data-testid="product-cta"
        >
          Cek Produk
        </a>
      </div>
    </div>
  );
}
