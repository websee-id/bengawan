import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function ProductNotFound() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Produk tidak ditemukan
          </h1>
          <p className="text-gray-600 mb-8">
            Maaf, produk yang Anda cari tidak tersedia atau sudah dihapus.
          </p>
          <Link
            href="/products"
            className="inline-block bg-[#172D9D] text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors min-h-[44px]"
          >
            Lihat Semua Produk
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
