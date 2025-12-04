import Header from '@/components/Header';
import Footer from '@/components/Footer';
import DiscountProductCard from '@/components/DiscountProductCard';
import { discountProducts } from '@/data/discountProducts';

export default function DiskonPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {discountProducts.map((product) => (
            <DiscountProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
