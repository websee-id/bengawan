import { Phone } from 'lucide-react';

interface MarketplaceLinksProps {
  whatsappUrl?: string;
  shopeeUrl?: string;
  tokopediaUrl?: string;
  productName: string;
}

export default function MarketplaceLinks({
  whatsappUrl,
  shopeeUrl,
  tokopediaUrl,
  productName,
}: MarketplaceLinksProps) {
  const defaultWhatsappUrl = `https://wa.me/6285123456789?text=Halo, saya tertarik dengan ${encodeURIComponent(productName)}`;

  return (
    <div className="flex flex-wrap gap-4 mt-6">
      {/* WhatsApp */}
      <a
        href={whatsappUrl || defaultWhatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-16 h-16 bg-green-500 hover:bg-green-600 rounded-full transition-colors min-w-[44px] min-h-[44px]"
        aria-label="Contact via WhatsApp"
      >
        <Phone size={28} className="text-white" />
      </a>

      {/* Shopee */}
      {shopeeUrl && (
        <a
          href={shopeeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-16 h-16 bg-orange-500 hover:bg-orange-600 rounded-full transition-colors min-w-[44px] min-h-[44px]"
          aria-label="Buy on Shopee"
        >
          <svg viewBox="0 0 24 24" className="w-8 h-8 text-white fill-current">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
          </svg>
        </a>
      )}

      {/* Tokopedia */}
      {tokopediaUrl && (
        <a
          href={tokopediaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-16 h-16 bg-green-600 hover:bg-green-700 rounded-full transition-colors min-w-[44px] min-h-[44px]"
          aria-label="Buy on Tokopedia"
        >
          <svg viewBox="0 0 24 24" className="w-8 h-8 text-white fill-current">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          </svg>
        </a>
      )}
    </div>
  );
}
