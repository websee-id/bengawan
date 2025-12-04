'use client';

import { useState } from 'react';
import { Search, Phone, Menu, X, MapPin, ChevronDown } from 'lucide-react';
import Image from 'next/image';
import { categories } from '@/data/categories';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoryMenuOpen, setCategoryMenuOpen] = useState(false);

  return (
    <>
      {/* Operating Hours Banner - Not Sticky */}
      <div className="bg-white text-xs text-gray-600 py-1 px-4 md:px-14">
        <div className="max-w-7xl mx-auto px-4">
          <span>Buka setiap hari 08.00 - 21.00 WIB</span>
        </div>
      </div>

      {/* Main Header - Sticky */}
      <div className="bg-white py-4 px-4 md:px-14 sticky top-0 z-50">
        <div 
          className="max-w-7xl mx-auto px-4 py-3 rounded-[20px] text-white"
          style={{
            background: 'linear-gradient(90deg, #8FB2FF 28.85%, #4754CD 81.25%, #172D9D 100%)',
            boxShadow: '0px 5px 8px 3px rgba(0, 0, 0, 0.25)'
          }}
        >
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <a href="/" className="flex items-center shrink-0">
              <Image
                src="/LOGOWHITE 1.png"
                alt="Bengawan Komputer"
                width={150}
                height={40}
                className="h-10 w-auto"
                priority
              />
            </a>

            {/* Search Bar - Hidden on mobile */}
            <div className="hidden md:flex flex-1 max-w-md">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Cari produk disini"
                  className="w-full px-4 py-2 pr-10 rounded-full bg-white text-gray-800 placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                />
                <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-800">
                  <Search size={18} />
                </button>
              </div>
            </div>

            {/* WhatsApp Button */}
            <a
              href="https://wa.me/6285123456789"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 bg-white text-[#172D9D] px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors"
            >
              <Phone size={16} />
              <span className="hidden lg:inline">085123456789</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <div className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="hidden md:flex items-center justify-between py-3">
            {/* Left: Kategori Button with Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setCategoryMenuOpen(!categoryMenuOpen)}
                className="flex items-center gap-2 bg-[#172D9D] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
              >
                <Menu size={18} />
                Kategori Produk
                <ChevronDown size={16} className={`transition-transform ${categoryMenuOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {/* Dropdown Menu */}
              {categoryMenuOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-lg border py-2 z-50">
                  {categories.map((category) => (
                    <a
                      key={category.id}
                      href={category.href}
                      className="block px-4 py-2 hover:bg-gray-100 transition-colors"
                    >
                      <div className="font-medium text-gray-900 text-sm">{category.title}</div>
                      <div className="text-xs text-gray-500">{category.subtitle}</div>
                    </a>
                  ))}
                  <hr className="my-2" />
                  <a
                    href="/products"
                    className="block px-4 py-2 text-[#172D9D] hover:bg-gray-100 text-sm font-medium"
                  >
                    Lihat Semua Produk
                  </a>
                </div>
              )}
            </div>

            {/* Center: Navigation Links */}
            <nav className="flex items-center gap-8">
              <a href="/tentang-kami" className="text-gray-700 hover:text-[#172D9D] text-sm font-medium transition-colors">
                Tentang Kami
              </a>
              <a href="/service" className="text-gray-700 hover:text-[#172D9D] text-sm font-medium transition-colors">
                Service
              </a>
              <a href="/diskon" className="text-gray-700 hover:text-[#172D9D] text-sm font-medium transition-colors">
                Diskon
              </a>
            </nav>

            {/* Right: Lokasi Button */}
            <a
              href="/lokasi"
              className="flex items-center gap-2 bg-[#172D9D] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              <MapPin size={18} />
              Lokasi Toko
            </a>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b shadow-lg">
          <div className="px-4 py-4 space-y-4">
            {/* Mobile Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="Cari produk disini"
                className="w-full px-4 py-3 pr-10 rounded-lg border text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#172D9D] text-white p-2 rounded-lg">
                <Search size={16} />
              </button>
            </div>

            {/* Mobile Navigation */}
            <nav className="flex flex-col gap-2">
              <a href="/tentang-kami" className="text-gray-700 hover:text-[#172D9D] py-2 text-sm font-medium">
                Tentang Kami
              </a>
              <a href="/service" className="text-gray-700 hover:text-[#172D9D] py-2 text-sm font-medium">
                Service
              </a>
              <a href="/diskon" className="text-gray-700 hover:text-[#172D9D] py-2 text-sm font-medium">
                Diskon
              </a>
            </nav>

            {/* Mobile Action Buttons */}
            <div className="flex flex-col gap-2">
              {/* Mobile Category Links */}
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="text-sm font-medium text-gray-900 mb-2">Kategori Produk</div>
                {categories.map((category) => (
                  <a
                    key={category.id}
                    href={category.href}
                    className="block py-2 text-sm text-gray-700 hover:text-[#172D9D]"
                  >
                    {category.title} - {category.subtitle}
                  </a>
                ))}
              </div>
              <a
                href="/lokasi"
                className="flex items-center justify-center gap-2 bg-[#172D9D] text-white px-4 py-3 rounded-lg text-sm font-medium"
              >
                <MapPin size={18} />
                Lokasi Toko
              </a>
              <a
                href="https://wa.me/6285123456789"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border border-[#172D9D] text-[#172D9D] px-4 py-3 rounded-lg text-sm font-medium"
              >
                <Phone size={18} />
                WhatsApp: 085123456789
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
