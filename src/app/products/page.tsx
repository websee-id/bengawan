import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ShopContent from '@/components/shop/ShopContent';

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <ShopContent />
      </main>
      <Footer />
    </div>
  );
}
