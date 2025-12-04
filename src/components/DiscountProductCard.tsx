'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Product } from '@/types';
import { formatPrice } from '@/utils/formatPrice';

interface DiscountProductCardProps {
  product: Product;
}

export default function DiscountProductCard({ product }: DiscountProductCardProps) {
  const [imgError, setImgError] = useState(false);

  const whatsappUrl = `https://wa.me/6285123456789?text=Halo, saya tertarik dengan ${encodeURIComponent(product.name)} (Diskon)`;

  return (
    <div className="card flex flex-col">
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
        <h3 className="text-xs sm:text-sm font-medium text-gray-800 line-clamp-2">
          {product.name}
        </h3>
        
        {/* Price with discount */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
          {product.originalPrice && (
            <span className="text-[10px] sm:text-xs text-gray-400 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
          <span className="text-xs sm:text-sm font-bold text-gray-900">
            {formatPrice(product.price)}
          </span>
        </div>

        {/* Marketplace Buttons */}
        <div className="flex items-center gap-1 sm:gap-2 mt-auto pt-2">
          {/* WhatsApp */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 hover:opacity-80 transition-opacity"
            aria-label="WhatsApp"
          >
            <Image
              src="/whatsapp.png"
              alt="WhatsApp"
              width={32}
              height={32}
              className="w-full h-full object-contain"
            />
          </a>

          {/* Shopee */}
          {product.shopeeUrl && (
            <a
              href={product.shopeeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 hover:opacity-80 transition-opacity"
              aria-label="Shopee"
            >
              <Image
                src="/shopee.png"
                alt="Shopee"
                width={32}
                height={32}
                className="w-full h-full object-contain"
              />
            </a>
          )}

          {/* Tokopedia */}
          {product.tokopediaUrl && (
            <a
              href={product.tokopediaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 hover:opacity-80 transition-opacity"
              aria-label="Tokopedia"
            >
              <Image
                src="/tokopedia.png"
                alt="Tokopedia"
                width={32}
                height={32}
                className="w-full h-full object-contain"
              />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
