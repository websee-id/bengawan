import { Product } from '@/types';
import ImageGallery from './ImageGallery';
import ProductInfo from './ProductInfo';
import MarketplaceLinks from './MarketplaceLinks';

interface ProductDetailContentProps {
  product: Product;
}

export default function ProductDetailContent({ product }: ProductDetailContentProps) {
  // Use images array if available, otherwise use single image
  const images = product.images && product.images.length > 0 
    ? product.images 
    : [product.image];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Image Gallery - Left side on desktop */}
        <div className="w-full md:w-1/2">
          <ImageGallery images={images} productName={product.name} />
        </div>

        {/* Product Info - Right side on desktop */}
        <div className="w-full md:w-1/2">
          <ProductInfo product={product} />
          <MarketplaceLinks
            whatsappUrl={product.whatsappMessage}
            shopeeUrl={product.shopeeUrl}
            tokopediaUrl={product.tokopediaUrl}
            productName={product.name}
          />
        </div>
      </div>
    </div>
  );
}
