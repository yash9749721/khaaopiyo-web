import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { isFirebaseConfigured } from '../config/env';
import { buildGeneralInquiryMessage, buildWhatsAppUrl } from '../api';
import { useProductsSubscription } from '../hooks';
import { AlertBanner, WhatsAppIcon } from '../components/ui';
import { HeroIntroOverlay } from '../components/motion';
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
  const [introMorphStarted, setIntroMorphStarted] = useState(false);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return products;
    return products.filter((item) => item.category === activeCategory);
  }, [products, activeCategory]);

  const floatingWhatsAppUrl = buildWhatsAppUrl(buildGeneralInquiryMessage());

  return (
    <div className="min-h-screen flex flex-col relative isolate overflow-x-clip bg-ivory-cream text-espresso-brown">
      {/* Vibrant Warm Ambient Mesh Backdrop */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 -left-24 w-[420px] sm:w-[520px] h-[420px] sm:h-[520px] rounded-full bg-terracotta-orange/15 blur-3xl" />
        <div className="absolute top-64 -right-32 w-[380px] sm:w-[480px] h-[380px] sm:h-[480px] rounded-full bg-kraft-paper/60 blur-3xl" />
        <div className="absolute bottom-24 left-1/3 w-[340px] sm:w-[440px] h-[340px] sm:h-[440px] rounded-full bg-terracotta-tint blur-3xl" />
      </div>

      {!isFirebaseConfigured && (
        <div className="bg-terracotta-tint border-b border-kraft-border px-lg py-xs flex justify-center">
          <AlertBanner
            variant="info"
            message="Preview Mode: Configure VITE_FIREBASE_* keys in .env.local or Vercel Environment Variables to connect live Firestore inventory."
            className="border-0 bg-transparent p-0"
          />
        </div>
      )}

      <StorefrontHeader revealActive={introMorphStarted} />

      <main className="flex-1">
        <HeroSection revealActive={introMorphStarted} />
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
        <section className="max-w-[1440px] w-full mx-auto px-md sm:px-lg pb-2xl sm:pb-3xl grid grid-cols-1 lg:grid-cols-12 gap-lg lg:gap-xl items-stretch">
          <SleevePreviewer />
          <WeddingInquiryForm />
        </section>
        <FaqSection />
      </main>

      <StorefrontFooter />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />

      <BulkCartDrawer />
      <HeroIntroOverlay onMorphStart={() => setIntroMorphStarted(true)} />

      {floatingWhatsAppUrl !== '#' && (
        <a
          href={floatingWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-whatsapp-green text-on-primary flex items-center justify-center shadow-lg border border-pure-white transition-transform duration-state-change hover:scale-105"
        >
          <WhatsAppIcon className="w-5 h-5 sm:w-6 sm:h-6" />
        </a>
      )}
    </div>
  );
}
