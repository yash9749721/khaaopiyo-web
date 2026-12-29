import { Truck } from 'lucide-react';
import { BRAND } from '../../constants/catalog';
import { BUTTON_BASE, BUTTON_VARIANTS, OptimizedImage } from '../../components/ui';

export default function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#1D0F09]">
      {/* Full-bleed dark-ground background photo with the two cups anchored cleanly on the right */}
      <div aria-hidden="true" className="absolute inset-0">
        <OptimizedImage
          src={BRAND.heroBannerUrl}
          alt=""
          width={1344}
          height={756}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="hero-parallax-media w-full h-full object-cover object-[78%_center] lg:object-right"
        />
        {/* Feathered blur & rich dark espresso gradient following the hero text, clearing before the cups */}
        <div
          className="hidden lg:block absolute inset-y-0 left-0 w-[68%] backdrop-blur-xl bg-[#1D0F09]/55"
          style={{
            WebkitMaskImage:
              'linear-gradient(to right, black 46%, rgba(0,0,0,0.65) 68%, transparent 100%)',
            maskImage:
              'linear-gradient(to right, black 46%, rgba(0,0,0,0.65) 68%, transparent 100%)',
          }}
        />
        {/* Mobile/tablet uniform soft espresso scrim for effortless white-text legibility */}
        <div className="lg:hidden absolute inset-0 backdrop-blur-[5px] bg-[#1D0F09]/65" />
        {/* Seamless bottom merge into warm ivory page */}
        <div className="absolute inset-x-0 bottom-0 h-24 sm:h-28 bg-gradient-to-t from-ivory-cream via-ivory-cream/30 to-transparent" />
      </div>

      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-md sm:px-lg pt-2xl pb-24 sm:pt-3xl sm:pb-32">
        <div className="max-w-xl flex flex-col items-start gap-md sm:gap-lg">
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
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-ivory-cream text-balance">
            Ghar wali chai, khane wala cup.
          </h1>

          <p
            className="hero-enter font-body text-body-lg text-ivory-cream/90 max-w-prose text-pretty"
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
