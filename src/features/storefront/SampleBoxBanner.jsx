import { MessageCircle } from 'lucide-react';
import { BRAND } from '../../constants/catalog';
import { buildSampleBoxMessage, buildWhatsAppUrl } from '../../api';
import { BUTTON_BASE, BUTTON_VARIANTS, OptimizedImage } from '../../components/ui';
import { Reveal } from '../../components/motion';

export default function SampleBoxBanner() {
  const sampleBoxUrl = buildWhatsAppUrl(buildSampleBoxMessage());

  return (
    <section id="sample-box" className="scroll-mt-20 max-w-[1440px] w-full mx-auto px-md sm:px-lg pb-2xl sm:pb-3xl">
      <Reveal className="bg-pure-white/75 backdrop-blur-xl border border-pure-white ring-1 ring-warm-oat-border rounded-xl p-md sm:p-lg md:p-xl shadow-[0_12px_36px_rgba(43,22,14,0.06)] grid grid-cols-1 lg:grid-cols-12 gap-lg lg:gap-xl items-center">
        <div className="lg:col-span-5">
          <OptimizedImage
            src={BRAND.sampleBoxImageUrl}
            fallbackSrc={BRAND.heroImageUrl}
            alt="Assorted KHAAOPIYO mixed tasting sample box with edible biscuit cup flavors"
            width={720}
            height={540}
            loading="lazy"
            decoding="async"
            className="w-full aspect-[4/3] object-cover rounded-lg"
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
          <div className="pt-xs w-full sm:w-auto">
            <a
              href={sampleBoxUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${BUTTON_BASE} ${BUTTON_VARIANTS.primaryLg} shadow-md shadow-terracotta-orange/20 w-full sm:w-auto`}
            >
              <MessageCircle className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>Request Sample on WhatsApp</span>
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
