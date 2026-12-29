import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Coffee, Leaf, MapPin, Package, Sparkles } from 'lucide-react';
import { BRAND, DELIVERY_CORRIDOR, PRICING } from '../constants/catalog';
import {
  buildGeneralInquiryMessage,
  buildSampleBoxMessage,
  buildWhatsAppUrl,
} from '../api';
import {
  BUTTON_BASE,
  BUTTON_VARIANTS,
  OptimizedImage,
  WhatsAppIcon,
} from '../components/ui';
import StorefrontHeader from '../features/storefront/StorefrontHeader';
import StorefrontFooter from '../features/storefront/StorefrontFooter';
import BulkCartDrawer from '../features/cart/BulkCartDrawer';

const PILLARS = [
  {
    icon: Leaf,
    title: '100% Eggless & Whole-Grain',
    description:
      'Every cup is vegetarian, eggless, and baked with whole-grain flour in our Bhiwani facility—offering a crisp bite without plastic coatings or paper waste.',
  },
  {
    icon: Coffee,
    title: 'Two Wholesale Lines',
    description:
      'We bake our Desi Volume Line for chai stalls, tapris, canteens, and weddings, alongside our Premium Cafe Line for espresso bars, lattes, and dessert menus.',
  },
  {
    icon: Package,
    title: 'Hygienic B2B Packaging',
    description: `All flavors ship in food-grade master cartons of ${PRICING.cupsPerBox} cups with clear per-flavor MOQs so cafes and caterers can stock up smoothly.`,
  },
  {
    icon: Sparkles,
    title: 'Custom Branded Sleeves',
    description: `Turn every pour into a keepsake with custom printed kraft sleeves (+₹${PRICING.sleevePricePerCup.toFixed(
      2
    )}/cup) featuring your cafe name or wedding hashtag.`,
  },
];

export default function AboutPage() {
  useEffect(() => {
    document.title = 'About Us — KHAAOPIYO ∞';
    window.scrollTo(0, 0);
  }, []);

  const sampleBoxUrl = buildWhatsAppUrl(buildSampleBoxMessage());
  const generalWhatsAppUrl = buildWhatsAppUrl(buildGeneralInquiryMessage());

  return (
    <div className="min-h-screen flex flex-col relative isolate overflow-x-clip bg-ivory-cream text-espresso-brown">
      {/* Vibrant Warm Ambient Mesh Backdrop */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 -left-24 w-[420px] sm:w-[520px] h-[420px] sm:h-[520px] rounded-full bg-terracotta-orange/15 blur-3xl" />
        <div className="absolute top-64 -right-32 w-[380px] sm:w-[480px] h-[380px] sm:h-[480px] rounded-full bg-kraft-paper/60 blur-3xl" />
        <div className="absolute bottom-24 left-1/3 w-[340px] sm:w-[440px] h-[340px] sm:h-[440px] rounded-full bg-terracotta-tint blur-3xl" />
      </div>

      <StorefrontHeader />

      <main className="flex-1">
        {/* Story Hero */}
        <section className="max-w-[1440px] w-full mx-auto px-md sm:px-lg py-xl sm:py-2xl lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl lg:gap-2xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-md">
              <span className="font-body text-label-sm text-terracotta-hover">
                About KHAAOPIYO
              </span>
              <h1 className="font-headline text-display-lg-mobile sm:text-display-lg text-espresso-brown tracking-tight">
                Ghar wali chai, khane wala cup.
              </h1>
              <p className="font-body text-body-lg text-cocoa-gray max-w-[60ch] leading-relaxed">
                KHAAOPIYO is a B2B edible biscuit cup brand based in Bhiwani, Haryana.
                We bake sturdy, flavorful cups meant to be sipped from and eaten—helping
                chai stalls, cafes, offices, and wedding caterers replace single-use
                disposable cups with something memorable.
              </p>
              <p className="font-body text-body-md text-cocoa-gray max-w-[60ch] leading-relaxed">
                What starts as a familiar evening chai ritual becomes a zero-plastic
                serving experience: crisp baked walls, warm Indian spices or rich cocoa
                linings, and optional custom sleeves printed for your brand or celebration.
              </p>
              <div className="flex flex-wrap items-center gap-sm pt-xs">
                <Link
                  to="/#menu"
                  className={`${BUTTON_BASE} ${BUTTON_VARIANTS.primaryLg}`}
                >
                  <span>Explore Wholesale Menu</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                {sampleBoxUrl !== '#' && (
                  <a
                    href={sampleBoxUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${BUTTON_BASE} ${BUTTON_VARIANTS.secondaryLg}`}
                  >
                    <span>Order Sample Box</span>
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden bg-pure-white/75 backdrop-blur-xl border border-pure-white ring-1 ring-warm-oat-border p-sm shadow-[0_12px_36px_rgba(43,22,14,0.06)]">
                <div className="aspect-[4/3] rounded-md overflow-hidden bg-ivory-cream">
                  <OptimizedImage
                    src={BRAND.heroImageUrl}
                    alt="Warm chai poured into a baked KHAAOPIYO edible biscuit cup"
                    width="800"
                    height="600"
                    loading="eager"
                    fetchPriority="high"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-sm pt-sm pb-xs flex items-center justify-between gap-sm">
                  <span className="font-body text-label-lg text-espresso-brown">
                    Baked in Bhiwani, Haryana
                  </span>
                  <span className="font-body text-label-sm text-cocoa-gray">
                    100% Eggless • B2B Wholesale
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pillars */}
        <section className="border-y border-warm-oat-border/80 bg-pure-white/55 backdrop-blur-md">
          <div className="max-w-[1440px] w-full mx-auto px-md sm:px-lg py-xl sm:py-2xl flex flex-col gap-lg">
            <div className="max-w-2xl">
              <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-espresso-brown">
                What Goes Into Every Carton
              </h2>
              <p className="font-body text-body-md text-cocoa-gray mt-xs">
                Straightforward wholesale standards designed for busy counters and memorable events.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">
              {PILLARS.map(({ icon: Icon, title, description }) => (
                <article
                  key={title}
                  className="rounded-xl bg-pure-white/80 backdrop-blur-xl border border-pure-white ring-1 ring-warm-oat-border p-lg shadow-sm flex flex-col gap-sm"
                >
                  <div className="w-10 h-10 rounded-full bg-terracotta-tint text-terracotta-hover flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-headline text-title-md text-espresso-brown">
                    {title}
                  </h3>
                  <p className="font-body text-body-md text-cocoa-gray leading-relaxed">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Delivery Corridor & Direct Contact */}
        <section className="max-w-[1440px] w-full mx-auto px-md sm:px-lg py-xl sm:py-2xl">
          <div className="rounded-xl bg-pure-white/75 backdrop-blur-xl border border-pure-white ring-1 ring-warm-oat-border p-lg sm:p-2xl shadow-[0_12px_36px_rgba(43,22,14,0.06)] flex flex-col lg:flex-row lg:items-center justify-between gap-lg">
            <div className="flex flex-col gap-sm max-w-2xl">
              <div className="inline-flex items-center gap-xs font-body text-label-sm text-terracotta-hover">
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>Direct Wholesale Delivery Corridor</span>
              </div>
              <h2 className="font-headline text-headline-md text-espresso-brown">
                {DELIVERY_CORRIDOR.join(' • ')}
              </h2>
              <p className="font-body text-body-md text-cocoa-gray leading-relaxed">
                Every inquiry is handled directly with our Bhiwani team on WhatsApp—no
                middlemen or automated portals. We recommend ordering a Mixed Tasting
                Sample Box to test our cups with your exact beverage temperature and
                serving style before placing a bulk order.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-sm shrink-0">
              {generalWhatsAppUrl !== '#' && (
                <a
                  href={generalWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${BUTTON_BASE} ${BUTTON_VARIANTS.primaryLg}`}
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              )}
              <Link
                to="/#weddings"
                className={`${BUTTON_BASE} ${BUTTON_VARIANTS.secondaryLg}`}
              >
                <span>Wedding &amp; Event Quote</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <StorefrontFooter />
      <BulkCartDrawer />
    </div>
  );
}
