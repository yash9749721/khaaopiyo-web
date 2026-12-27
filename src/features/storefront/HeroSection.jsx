import { Truck } from 'lucide-react';
import { BRAND } from '../../constants/catalog';
import { BUTTON_BASE, BUTTON_VARIANTS, OptimizedImage } from '../../components/ui';
import { SteamWisps } from '../../components/motion';

export default function HeroSection() {
  return (
    <section className="max-w-[1440px] w-full mx-auto px-md sm:px-lg pt-lg pb-xl sm:pt-2xl sm:pb-2xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg lg:gap-xl items-center">
        <div className="lg:col-span-6 flex flex-col items-start gap-md sm:gap-lg">
          <span
            className="hero-enter inline-flex items-center gap-xs rounded-full bg-pure-white border border-warm-oat-border px-md py-xs"
            style={{ animationDelay: '0ms' }}
          >
            <Truck className="w-4 h-4 text-terracotta-hover" aria-hidden="true" />
            <span className="font-body text-label-sm text-espresso-brown">
              Bhiwani → Haryana &amp; Delhi NCR
            </span>
          </span>

          {/* Render LCP headline immediately at opacity 1 for fastest paint */}
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-espresso-brown text-balance">
            Ghar wali chai, khane wala cup.
          </h1>

          <p
            className="hero-enter font-body text-body-lg text-cocoa-gray max-w-prose text-pretty"
            style={{ animationDelay: '100ms' }}
          >
            100% eggless, whole-grain baked edible biscuit cups crafted for chai taps, specialty cafes, and zero-plastic wedding catering across Haryana &amp; Delhi NCR.
          </p>

          <div
            className="hero-enter flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-sm sm:gap-md pt-xs w-full sm:w-auto"
            style={{ animationDelay: '180ms' }}
          >
            <a
              href="#sample-box"
              data-magnetic
              className={`${BUTTON_BASE} ${BUTTON_VARIANTS.primaryLg} w-full sm:w-auto transition-transform duration-150`}
            >
              Order Sample Box
            </a>
            <a
              href="#menu"
              data-magnetic
              className={`${BUTTON_BASE} ${BUTTON_VARIANTS.secondaryLg} w-full sm:w-auto transition-transform duration-150`}
            >
              Explore Flavors
            </a>
          </div>
        </div>

        {/* Render LCP hero image immediately without opacity:0 animation delay */}
        <div className="lg:col-span-6">
          <div className="relative bg-pure-white border border-warm-oat-border rounded-lg p-sm overflow-hidden">
            <OptimizedImage
              src={BRAND.heroImageUrl}
              alt="Edible golden baked biscuit cup filled with steaming hot masala chai"
              width={880}
              height={660}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="hero-parallax-media w-full aspect-[4/3] object-cover rounded-md"
            />
            <SteamWisps
              tone="dark-bg"
              className="left-[49%] -translate-x-1/2 top-[6%] sm:top-[8%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
