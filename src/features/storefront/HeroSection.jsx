import { Truck } from 'lucide-react';
import { BRAND } from '../../constants/catalog';
import { BUTTON_BASE, BUTTON_VARIANTS, OptimizedImage } from '../../components/ui';

export default function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#180B06]">
      {/* Mobile (< 640px): Sharp, unblurred two-cup hero showcase at top fading cleanly into dark text below */}
      <div className="sm:hidden relative w-full aspect-[16/10] overflow-hidden">
        <OptimizedImage
          src={BRAND.heroBannerUrl}
          alt="Steaming masala chai in a baked edible biscuit cup beside a dark chocolate-lined edible cup"
          width={1344}
          height={756}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="w-full h-full object-cover object-[86%_center]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#180B06] via-[#180B06]/50 to-transparent"
        />
      </div>

      {/* Tablet & Desktop (>= 640px): Natural dark-espresso bokeh left + crystal-clear two cups & kettle right */}
      <div aria-hidden="true" className="hidden sm:block absolute inset-0">
        <OptimizedImage
          src={BRAND.heroBannerUrl}
          alt=""
          width={1344}
          height={756}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="hero-parallax-media w-full h-full object-cover object-[84%_bottom] lg:object-right-bottom"
        />
        {/* Whisper-soft left gradient for effortless white text contrast — zero blur over the kettle or cups */}
        <div
          className="absolute inset-y-0 left-0 w-[56%] backdrop-blur-[3px]"
          style={{
            background:
              'linear-gradient(to right, rgba(24,11,6,0.52) 0%, rgba(24,11,6,0.22) 55%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to right, black 55%, transparent 100%)',
            maskImage:
              'linear-gradient(to right, black 55%, transparent 100%)',
          }}
        />
        {/* Subtle bottom merge into warm ivory page */}
        <div className="absolute inset-x-0 bottom-0 h-16 sm:h-20 bg-gradient-to-t from-ivory-cream via-ivory-cream/20 to-transparent" />
      </div>

      {/* Mobile bottom ivory fade */}
      <div
        aria-hidden="true"
        className="sm:hidden absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ivory-cream via-ivory-cream/30 to-transparent pointer-events-none"
      />

      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-md sm:px-lg pt-md pb-20 sm:pt-2xl sm:pb-28 lg:pt-3xl lg:pb-32">
        <div className="sm:max-w-[54%] md:max-w-[50%] lg:max-w-lg flex flex-col items-start gap-md sm:gap-lg">
          <span
            className="hero-enter inline-flex items-center gap-xs rounded-full bg-pure-white/15 backdrop-blur-md border border-pure-white/25 px-md py-xs"
            style={{ animationDelay: '0ms' }}
          >
            <Truck className="w-4 h-4 text-terracotta-tint" aria-hidden="true" />
            <span className="font-body text-label-sm text-ivory-cream">
              Bhiwani → Haryana &amp; Delhi NCR
            </span>
          </span>

          {/* Render LCP headline immediately at opacity 1 for fastest paint */}
          <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-ivory-cream text-balance">
            Ghar wali chai, khane wala cup.
          </h1>

          <p
            className="hero-enter font-body text-body-md lg:text-body-lg text-ivory-cream/90 max-w-prose text-pretty"
            style={{ animationDelay: '100ms' }}
          >
            100% eggless, whole-grain baked edible biscuit cups crafted for chai stalls, specialty cafes, and zero-plastic weddings across Haryana &amp; Delhi NCR.
          </p>

          <div
            className="hero-enter flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-sm sm:gap-md pt-xs w-full sm:w-auto"
            style={{ animationDelay: '180ms' }}
          >
            <a
              href="#sample-box"
              className={`${BUTTON_BASE} ${BUTTON_VARIANTS.primaryLg} shadow-lg shadow-espresso-brown/40 hover:-translate-y-0.5 w-full sm:w-auto`}
            >
              Order Sample Box
            </a>
            <a
              href="#menu"
              className={`${BUTTON_BASE} border-[1.5px] border-pure-white/40 bg-pure-white/15 backdrop-blur-md hover:bg-pure-white/25 text-ivory-cream h-12 px-lg hover:-translate-y-0.5 w-full sm:w-auto`}
            >
              Explore Flavors
            </a>
          </div>

          <div
            className="hero-enter flex flex-wrap items-center gap-sm sm:gap-md pt-xs"
            style={{ animationDelay: '240ms' }}
          >
            <span className="font-body text-label-sm text-ivory-cream/90">
              Zero Plastic • 100% Eggless
            </span>
            <span className="font-body text-label-sm bg-pure-white/15 backdrop-blur-md border border-pure-white/25 text-ivory-cream px-md py-xs rounded-full">
              100-Cup Master Cartons
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
