import { useEffect, useState, useMemo } from 'react';
import {
  ShoppingBag,
  Truck,
  Coffee,
  CupSoda,
  Cookie,
  ChevronDown,
  MessageCircle,
  AlertCircle,
} from 'lucide-react';
import {
  CATEGORIES,
  DELIVERY_CORRIDOR,
  FAQ_ITEMS,
} from '../data/constants';
import { isFirebaseConfigured } from '../lib/firebase';
import { subscribeProducts, getPreviewProducts } from '../lib/productsService';
import {
  buildGeneralInquiryMessage,
  buildSampleBoxMessage,
  buildWhatsAppUrl,
} from '../lib/whatsapp';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import BulkCartDrawer, { WhatsAppIcon } from '../components/BulkCartDrawer';
import SleevePreviewer from '../components/SleevePreviewer';
import WeddingInquiryForm from '../components/WeddingInquiryForm';

export default function StorefrontPage() {
  const { totals, openDrawer } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setProducts(getPreviewProducts());
      setLoading(false);
      return;
    }

    setLoading(true);
    const unsubscribe = subscribeProducts(
      (items) => {
        setProducts(items);
        setLoading(false);
        setLoadError('');
      },
      (err) => {
        setLoadError(err?.message || 'Unable to load products from Firestore.');
        setLoading(false);
      },
      { includeHidden: false }
    );

    return () => unsubscribe();
  }, []);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return products;
    return products.filter((p) => p.category === activeCategory);
  }, [products, activeCategory]);

  const sampleBoxUrl = buildWhatsAppUrl(buildSampleBoxMessage());
  const floatingWaUrl = buildWhatsAppUrl(buildGeneralInquiryMessage());

  return (
    <div className="min-h-screen flex flex-col bg-ivory-cream text-espresso-brown">
      {/* Subtle config banner when Firebase keys are missing */}
      {!isFirebaseConfigured && (
        <div className="bg-terracotta-tint border-b border-kraft-border px-lg py-xs text-center">
          <p className="font-body text-label-sm text-espresso-brown inline-flex items-center gap-1.5 justify-center flex-wrap">
            <AlertCircle className="w-3.5 h-3.5 text-terracotta-hover" aria-hidden="true" />
            <span>
              Preview Mode: Add your Firebase &amp; Cloudinary keys to <code className="bg-pure-white/80 px-1.5 py-0.5 rounded">.env.local</code> to connect live Firestore inventory.
            </span>
          </p>
        </div>
      )}

      {/* Minimal Sticky Navbar */}
      <header className="sticky top-0 z-30 bg-ivory-cream/95 backdrop-blur-sm border-b border-warm-oat-border">
        <div className="max-w-7xl mx-auto px-lg py-md flex items-center justify-between gap-md">
          <a
            href="#"
            className="inline-flex items-center gap-sm shrink-0 group"
          >
            <img
              src="/images/logo-mark.png"
              alt="KHAAOPIYO logo"
              className="w-11 h-11 object-contain shrink-0 transition-transform duration-state-change group-hover:scale-105"
            />
            <div className="flex flex-col leading-none">
              <span className="font-headline text-headline-md text-espresso-brown tracking-tight">
                KHAAOPIYO
              </span>
              <span className="hidden sm:block font-body text-[11px] font-medium text-cocoa-gray mt-0.5">
                ghar wali chai, khane wala cup
              </span>
            </div>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-xl"
          >
            <a
              href="#menu"
              className="font-body text-label-lg text-cocoa-gray hover:text-espresso-brown transition-colors duration-state-change"
            >
              Menu
            </a>
            <a
              href="#sample-box"
              className="font-body text-label-lg text-cocoa-gray hover:text-espresso-brown transition-colors duration-state-change"
            >
              Sample Box
            </a>
            <a
              href="#weddings"
              className="font-body text-label-lg text-cocoa-gray hover:text-espresso-brown transition-colors duration-state-change"
            >
              Weddings
            </a>
            <a
              href="#faq"
              className="font-body text-label-lg text-cocoa-gray hover:text-espresso-brown transition-colors duration-state-change"
            >
              FAQ
            </a>
          </nav>

          <button
            type="button"
            onClick={openDrawer}
            className="inline-flex items-center justify-center gap-sm rounded-full bg-terracotta-orange hover:bg-terracotta-hover text-on-primary px-lg py-sm font-body text-label-lg transition-colors duration-state-change shrink-0 tabular-nums"
          >
            <ShoppingBag className="w-[18px] h-[18px]" aria-hidden="true" />
            <span>Bulk Cart ({totals.totalBoxes})</span>
          </button>
        </div>
      </header>

      <main className="flex-1">
        {/* Clean Hero Section */}
        <section className="max-w-7xl mx-auto px-lg pt-2xl pb-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-center">
            <div className="lg:col-span-6 flex flex-col items-start gap-lg">
              <span className="inline-flex items-center gap-xs rounded-full bg-pure-white border border-warm-oat-border px-md py-xs">
                <Truck
                  className="w-4 h-4 text-terracotta-hover"
                  aria-hidden="true"
                />
                <span className="font-body text-label-sm text-espresso-brown">
                  Bhiwani → Haryana &amp; Delhi NCR
                </span>
              </span>

              <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-espresso-brown text-balance">
                Ghar wali chai, khane wala cup.
              </h1>

              <p className="font-body text-body-lg text-cocoa-gray max-w-prose text-pretty">
                100% eggless, whole-grain baked edible biscuit cups crafted for chai taps, specialty cafes, and zero-plastic wedding catering across Haryana &amp; Delhi NCR.
              </p>

              <div className="flex flex-wrap items-center gap-md pt-xs">
                <a
                  href="#menu"
                  className="inline-flex items-center justify-center rounded-full bg-terracotta-orange hover:bg-terracotta-hover text-on-primary px-lg py-md font-body text-label-lg transition-colors duration-state-change"
                >
                  Explore Flavors
                </a>

                <a
                  href="#sample-box"
                  className="inline-flex items-center justify-center rounded-full bg-pure-white border border-warm-oat-border hover:border-espresso-brown text-espresso-brown px-lg py-md font-body text-label-lg transition-colors duration-state-change"
                >
                  Order Sample Box
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-pure-white border border-warm-oat-border rounded-lg p-sm">
                <img
                  src="/images/hero-chai-cup.jpg"
                  alt="Edible golden baked biscuit cup filled with steaming hot masala chai"
                  className="w-full aspect-[4/3] object-cover rounded-md"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 3-Step Strip ("Sip. Bite. Repeat.") */}
        <section className="max-w-7xl mx-auto px-lg pb-2xl">
          <div className="bg-pure-white border border-warm-oat-border rounded-lg p-lg md:p-xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-lg pb-lg border-b border-warm-oat-border">
              <h2 className="font-headline text-headline-md text-espresso-brown">
                Sip. Bite. Repeat.
              </h2>
              <p className="font-body text-body-md text-cocoa-gray">
                Dense baked biscuit walls crafted for clean serving—no plastic lining, no papery aftertaste.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-lg pt-lg">
              <div className="flex items-center gap-md">
                <div className="w-11 h-11 rounded-full bg-ivory-cream border border-warm-oat-border flex items-center justify-center shrink-0">
                  <Coffee
                    className="w-5 h-5 text-terracotta-hover"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <p className="font-body text-title-md text-espresso-brown">
                    1. Pour hot chai or coffee
                  </p>
                  <p className="font-body text-body-md text-cocoa-gray">
                    Built for masala chai, filter coffee, or espresso.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-md">
                <div className="w-11 h-11 rounded-full bg-ivory-cream border border-warm-oat-border flex items-center justify-center shrink-0">
                  <CupSoda
                    className="w-5 h-5 text-terracotta-hover"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <p className="font-body text-title-md text-espresso-brown">
                    2. Sip cleanly
                  </p>
                  <p className="font-body text-body-md text-cocoa-gray">
                    Subtle roasted aroma infusion with every sip.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-md">
                <div className="w-11 h-11 rounded-full bg-ivory-cream border border-warm-oat-border flex items-center justify-center shrink-0">
                  <Cookie
                    className="w-5 h-5 text-terracotta-hover"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <p className="font-body text-title-md text-espresso-brown">
                    3. Bite the crunchy cup
                  </p>
                  <p className="font-body text-body-md text-cocoa-gray">
                    Crisp biscuit finish with zero trash left behind.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Filterable Product Catalog */}
        <section id="menu" className="max-w-7xl mx-auto px-lg pb-3xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-lg mb-xl">
            <div className="flex flex-col gap-xs">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-espresso-brown">
                Wholesale Cup Catalog
              </h2>
              <p className="font-body text-body-md text-cocoa-gray">
                Packed in food-grade 100-cup master cartons. GST invoice provided on all B2B orders.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div
              role="tablist"
              aria-label="Product line filter"
              className="inline-flex flex-wrap items-center gap-sm"
            >
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`rounded-full px-lg py-sm font-body text-label-lg transition-colors duration-state-change ${
                      active
                        ? 'bg-terracotta-orange text-on-primary'
                        : 'bg-pure-white border border-warm-oat-border text-espresso-brown hover:border-espresso-brown'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="bg-pure-white border border-warm-oat-border rounded-lg overflow-hidden animate-pulse"
                >
                  <div className="aspect-[4/3] bg-warm-oat-border/50" />
                  <div className="p-lg flex flex-col gap-sm">
                    <div className="h-6 w-2/3 bg-warm-oat-border/70 rounded" />
                    <div className="h-4 w-1/2 bg-warm-oat-border/60 rounded" />
                    <div className="h-4 w-1/3 bg-warm-oat-border/50 rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : loadError ? (
            <div className="bg-pure-white border border-warm-oat-border rounded-lg p-xl text-center">
              <p className="font-body text-body-md text-cocoa-gray">
                {loadError}
              </p>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="bg-pure-white border border-warm-oat-border rounded-lg p-xl text-center">
              <p className="font-headline text-title-lg text-espresso-brown mb-xs">
                No products in this line yet
              </p>
              <p className="font-body text-body-md text-cocoa-gray">
                Check another category or add products from the Admin Dashboard.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg items-stretch">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpenQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          )}
        </section>

        {/* Mixed Tasting Sample Box Banner */}
        <section id="sample-box" className="max-w-7xl mx-auto px-lg pb-3xl">
          <div className="bg-pure-white border border-warm-oat-border rounded-lg p-lg md:p-xl grid grid-cols-1 lg:grid-cols-12 gap-xl items-center">
            <div className="lg:col-span-5">
              <img
                src="/images/sample-tasting-box.jpg"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/images/hero-chai-cup.jpg';
                }}
                alt="Assorted KHAAOPIYO mixed tasting sample box with edible biscuit cup flavors"
                className="w-full aspect-[4/3] object-cover rounded-md"
              />
            </div>

            <div className="lg:col-span-7 flex flex-col items-start gap-md">
              <span className="font-body text-label-sm bg-terracotta-tint text-terracotta-hover px-md py-xs rounded-full">
                B2B Tasting Kit • Assorted Flavors
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-espresso-brown text-balance">
                Taste every Desi &amp; Cafe cup before you order in bulk.
              </h2>
              <p className="font-body text-body-md text-cocoa-gray max-w-prose text-pretty">
                Built for cafe owners, chai chains, and wedding caterers. Test crunch, aroma, and pairing with your own brew—shipped directly from our Bhiwani bakery.
              </p>
              <div className="pt-xs">
                <a
                  href={sampleBoxUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-sm rounded-full bg-terracotta-orange hover:bg-terracotta-hover text-on-primary px-lg py-md font-body text-label-lg transition-colors duration-state-change"
                >
                  <MessageCircle className="w-[18px] h-[18px]" aria-hidden="true" />
                  <span>Request Sample on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Live Custom Sleeve Previewer */}
        <SleevePreviewer />

        {/* Quick Wedding & Event Inquiry Form */}
        <WeddingInquiryForm />

        {/* Delivery Corridor Strip & FAQ Accordion */}
        <section id="faq" className="max-w-7xl mx-auto px-lg pb-3xl">
          {/* Delivery Corridor Strip */}
          <div className="border-y border-warm-oat-border py-lg mb-2xl text-center">
            <p className="font-body text-label-sm text-cocoa-gray mb-xs uppercase tracking-wider">
              Direct Wholesale Delivery Corridor
            </p>
            <p className="font-headline text-title-lg text-espresso-brown">
              {DELIVERY_CORRIDOR.join(' • ')}
            </p>
          </div>

          {/* FAQ Accordion */}
          <div className="max-w-3xl mx-auto">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-espresso-brown text-center mb-xl">
              Frequently Asked Questions
            </h2>

            <div className="faq-accordion bg-pure-white border border-warm-oat-border rounded-lg divide-y divide-warm-oat-border">
              {FAQ_ITEMS.map((item, idx) => (
                <details
                  key={item.question}
                  className="group p-lg"
                  open={idx === 0}
                >
                  <summary className="flex items-center justify-between gap-md cursor-pointer list-none">
                    <span className="font-body text-title-md text-espresso-brown">
                      {item.question}
                    </span>
                    <ChevronDown
                      className="w-5 h-5 text-cocoa-gray shrink-0 transition-transform duration-state-change group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="pt-md">
                    <p className="font-body text-body-md text-cocoa-gray">
                      {item.answer}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-warm-oat-border bg-pure-white">
        <div className="max-w-7xl mx-auto px-lg pt-xl pb-24 flex flex-col md:flex-row items-center justify-between gap-md">
          <div className="flex flex-col md:flex-row items-center gap-md">
            <div className="inline-flex items-center gap-sm">
              <img
                src="/images/logo-mark.png"
                alt="KHAAOPIYO logo"
                className="w-10 h-10 object-contain shrink-0"
              />
              <span className="font-headline text-title-lg text-espresso-brown">
                KHAAOPIYO
              </span>
            </div>
            <span className="font-body text-body-md text-cocoa-gray">
              Baked in Bhiwani • Serving Haryana &amp; Delhi NCR
            </span>
          </div>
          <p className="font-body text-label-sm text-cocoa-gray">
            100% Eggless • Zero Plastic Waste • B2B Wholesale Only
          </p>
        </div>
      </footer>

      {/* Quick-View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />

      {/* Slide-Over Bulk Cart Drawer */}
      <BulkCartDrawer />

      {/* Floating WhatsApp Button */}
      <a
        href={floatingWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-whatsapp-green text-on-primary flex items-center justify-center border border-pure-white transition-transform duration-state-change hover:scale-105"
      >
        <WhatsAppIcon className="w-6 h-6" />
      </a>
    </div>
  );
}
