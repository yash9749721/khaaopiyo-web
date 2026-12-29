import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { isFirebaseConfigured } from '../config/env';
import { buildGeneralInquiryMessage, buildWhatsAppUrl } from '../api';
import { useProductsSubscription } from '../hooks';
import { AlertBanner, WhatsAppIcon } from '../components/ui';
import StorefrontHeader from '../features/storefront/StorefrontHeader';
import HeroSection from '../features/storefront/HeroSection';
import ProcessStrip from '../features/storefront/ProcessStrip';
import CatalogSection from '../features/storefront/CatalogSection';
import QuickViewModal from '../features/storefront/QuickViewModal';
import SampleBoxBanner from '../features/storefront/SampleBoxBanner';
import SleevePreviewer from '../features/storefront/SleevePreviewer';
import WeddingInquiryForm from '../features/storefront/WeddingInquiryForm';
import FaqSection from '../features/storefront/FaqSection';
import StorefrontFooter from '../features/storefront/StorefrontFooter';
import BulkCartDrawer from '../features/cart/BulkCartDrawer';

export default function StorefrontPage() {
  const { hash } = useLocation();
  const { products, loading, error } = useProductsSubscription({
    includeHidden: false,
    allowPreviewFallback: true,
  });

  useEffect(() => {
    document.title = 'KHAAOPIYO ∞ — Edible Biscuit Cups Wholesale in Haryana & Delhi NCR';
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [hash]);

  const [activeCategory, setActiveCategory] = useState('all');
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return products;
    return products.filter((item) => item.category === activeCategory);
  }, [products, activeCategory]);

  const floatingWhatsAppUrl = buildWhatsAppUrl(buildGeneralInquiryMessage());

  return (
    <div className="min-h-screen flex flex-col bg-ivory-cream text-espresso-brown">
      {!isFirebaseConfigured && (
        <div className="bg-terracotta-tint border-b border-kraft-border px-lg py-xs flex justify-center">
          <AlertBanner
            variant="info"
            message="Preview Mode: Configure VITE_FIREBASE_* keys in .env.local or Vercel Environment Variables to connect live Firestore inventory."
            className="border-0 bg-transparent p-0"
          />
        </div>
      )}

      <StorefrontHeader />

      <main className="flex-1">
        <HeroSection />
        <ProcessStrip />
        <CatalogSection
          products={filteredProducts}
          loading={loading}
          error={error}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onOpenQuickView={setQuickViewProduct}
        />
        <SampleBoxBanner />
        <SleevePreviewer />
        <WeddingInquiryForm />
        <FaqSection />
      </main>

      <StorefrontFooter />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />

      <BulkCartDrawer />

      {floatingWhatsAppUrl !== '#' && (
        <a
          href={floatingWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-whatsapp-green text-on-primary flex items-center justify-center border border-pure-white transition-transform duration-state-change hover:scale-105"
        >
          <WhatsAppIcon className="w-5 h-5 sm:w-6 sm:h-6" />
        </a>
      )}
    </div>
  );
}
