import { Product } from '@/types';
import { formatPrice } from '@/utils/formatPrice';

interface ProductInfoProps {
  product: Product;
}

export default function ProductInfo({ product }: ProductInfoProps) {
  return (
    <div className="space-y-4">
      {/* Product Name */}
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
        {product.name}
      </h1>

      {/* Description/Specifications */}
      {product.description && (
        <p className="text-gray-600 leading-relaxed">
          {product.description}
        </p>
      )}

      {/* Price */}
      <p className="text-3xl md:text-4xl font-bold text-gray-900">
        {formatPrice(product.price)}
      </p>

      {/* Stock Status */}
      {product.stock === 'limited' && (
        <p className="text-sm text-gray-600">*stok terbatas</p>
      )}
      {product.stock === 'out' && (
        <p className="text-sm text-red-600 font-medium">Stok habis</p>
      )}
    </div>
  );
}
