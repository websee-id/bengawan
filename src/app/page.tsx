import Header from '@/components/Header';
import HeroBanner from '@/components/HeroBanner';
import ProductSection from '@/components/ProductSection';
import CategorySection from '@/components/CategorySection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <HeroBanner />
        <ProductSection />
        <CategorySection />
      </main>
      <Footer />
    </div>
  );
}
