import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductDetailContent from '@/components/product/ProductDetailContent';
import { getProductById } from '@/utils/getProductById';

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <ProductDetailContent product={product} />
      </main>
      <Footer />
    </div>
  );
}
