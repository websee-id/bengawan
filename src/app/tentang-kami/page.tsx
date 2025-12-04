import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Phone } from 'lucide-react';

export default function TentangKamiPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8 sm:py-12 md:py-20">
        <div className="flex flex-col md:flex-row items-center gap-6 sm:gap-8 md:gap-16">
          {/* Logo Section */}
          <div className="w-full md:w-1/2 flex justify-center">
            <div className="max-w-md">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="text-[#172D9D]">
                  <svg viewBox="0 0 60 60" className="w-12 h-12 sm:w-16 sm:h-16 md:w-24 md:h-24">
                    <path
                      fill="currentColor"
                      d="M30 5 L50 20 L50 45 L30 55 L10 45 L10 20 Z"
                    />
                    <path
                      fill="white"
                      d="M25 20 L40 30 L25 40 Z"
                    />
                  </svg>
                </div>
                <div>
                  <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold text-[#172D9D]">BENGAWAN</h1>
                  <p className="text-sm sm:text-lg md:text-2xl text-[#172D9D] tracking-widest">KOMPUTER</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="w-full md:w-1/2 space-y-4 sm:space-y-6 text-center md:text-left">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">
              SOLUSI TEKNOLOGI TANPA BATAS
            </h2>
            
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Bengawan Komputer adalah perusahaan IT yang memberikan solusi untuk pengadaan barang dan jasa. 
              Kami melayani kebutuhan perusahaan, pengadaan institusi pemerintahan dan pembelian pribadi.
            </p>

            <a
              href="https://wa.me/6285123456789?text=Halo, saya ingin bertanya tentang produk dan mendapatkan diskon"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#172D9D] text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg text-sm sm:text-base font-medium hover:bg-blue-700 transition-colors min-h-[44px]"
            >
              <Phone size={18} className="sm:w-5 sm:h-5" />
              <span className="hidden sm:inline">Hubungi Kami dan Dapatkan Diskon !</span>
              <span className="sm:hidden">Hubungi Kami</span>
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
