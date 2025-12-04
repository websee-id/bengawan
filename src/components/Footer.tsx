'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle feedback submission
    console.log('Feedback email:', email);
    setEmail('');
  };

  return (
    <footer className="bg-gray-100 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Logo and Address */}
          <div className="space-y-4">
            <a href="/" className="inline-block">
              <Image
                src="/LOGOCOLOUR.png"
                alt="Bengawan Komputer"
                width={150}
                height={40}
                className="h-10 w-auto"
              />
            </a>
            <div className="text-sm text-gray-600 space-y-1">
              <p>Jl. Adi Sucipto Manahan, Banjarsari,</p>
              <p>Kec. Kartasura, Kab. Sukoharjo</p>
              <p>Telp/WA: 085123456789</p>
              <p>Instagram: @bengawankomputer</p>
              <p>Facebook: @BENGAWANKOMPUTER</p>
              <p>TikTok: @laptopgamingsurakarta</p>
            </div>
            
            {/* Social/Marketplace Links */}
            <div className="flex flex-wrap gap-4 mt-4">
              <a
                href="https://shopee.co.id/bengawankomputer"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
              >
                <Image
                  src="/shopee.png"
                  alt="Shopee"
                  width={40}
                  height={40}
                  className="w-10 h-10"
                />
              </a>
              <a
                href="https://www.tokopedia.com/bengawankomputer"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
              >
                <Image
                  src="/tokopedia.png"
                  alt="Tokopedia"
                  width={40}
                  height={40}
                  className="w-10 h-10"
                />
              </a>
              <a
                href="https://wa.me/6285123456789"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
              >
                <Image
                  src="/whatsapp.png"
                  alt="WhatsApp"
                  width={40}
                  height={40}
                  className="w-10 h-10"
                />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Navigation</h4>
            <nav className="space-y-2">
              <a href="/" className="block text-sm text-gray-600 hover:text-[#172D9D]">
                Home
              </a>
              <a href="/tentang-kami" className="block text-sm text-gray-600 hover:text-[#172D9D]">
                Tentang Kami
              </a>
              <a href="/service" className="block text-sm text-gray-600 hover:text-[#172D9D]">
                Service
              </a>
              <a href="/diskon" className="block text-sm text-gray-600 hover:text-[#172D9D]">
                Diskon
              </a>
            </nav>
          </div>

          {/* Feedback Form */}
          <div className="lg:col-span-2">
            <h4 className="font-bold text-gray-900 mb-4">Beri Masukan</h4>
            <p className="text-sm text-gray-600 mb-4">
              Bantu kami jadi lebih baik! Sampaikan kritik dan saran Anda di sini
            </p>
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Tulis masukan kamu disini"
                className="flex-1 px-4 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                required
              />
              <button
                type="submit"
                className="bg-white border border-gray-300 px-6 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors min-h-[44px]"
              >
                Kirim
              </button>
            </form>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-300 pt-6 text-center">
          <p className="text-sm text-gray-600">
            Copyright © 2025 Bengawan Komputer
          </p>
        </div>
      </div>
    </footer>
  );
}
