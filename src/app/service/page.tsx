import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Phone } from 'lucide-react';

export default function ServicePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Service Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
          <a
            href="https://wa.me/6285123456789?text=Halo, saya ingin cek status service laptop saya"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-[#172D9D] text-white px-8 py-4 rounded-lg font-medium hover:bg-blue-700 transition-colors min-h-[44px]"
          >
            <Phone size={24} />
            <span>Check Status Service Anda</span>
          </a>
          
          <a
            href="https://wa.me/6285123456789?text=Halo, saya ingin konsultasi masalah laptop saya"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-[#172D9D] text-white px-8 py-4 rounded-lg font-medium hover:bg-blue-700 transition-colors min-h-[44px]"
          >
            <Phone size={24} />
            <span>Konsultasikan Masalah Laptopmu</span>
          </a>
        </div>

        {/* Map/Location Section */}
        <div className="w-full aspect-[16/9] md:aspect-[21/9] bg-gray-800 rounded-lg overflow-hidden">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3955.1234567890123!2d110.7890123456789!3d-7.5678901234567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwMzQnMDQuNCJTIDExMMKwNDcnMjAuNCJF!5e0!3m2!1sen!2sid!4v1234567890123"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Lokasi Bengawan Komputer"
            className="w-full h-full"
          />
        </div>

        {/* Service Info */}
        <div className="mt-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Layanan Service Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-bold text-gray-900 mb-2">Service Laptop</h3>
              <p className="text-gray-600 text-sm">Perbaikan hardware dan software laptop semua merk</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-bold text-gray-900 mb-2">Install Ulang</h3>
              <p className="text-gray-600 text-sm">Install Windows, driver, dan aplikasi yang dibutuhkan</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-bold text-gray-900 mb-2">Upgrade Hardware</h3>
              <p className="text-gray-600 text-sm">Upgrade RAM, SSD, dan komponen lainnya</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
