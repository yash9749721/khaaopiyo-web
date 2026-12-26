import { ChevronDown } from 'lucide-react';
import { DELIVERY_CORRIDOR, FAQ_ITEMS } from '../../constants/catalog';
import { Reveal } from '../../components/motion';

export default function FaqSection() {
  const corridorLabel = DELIVERY_CORRIDOR.join(' • ');

  return (
    <section id="faq" className="scroll-mt-20 max-w-[1440px] w-full mx-auto px-md sm:px-lg pb-2xl sm:pb-3xl">
      {/* Gentle Delivery Corridor Marquee (pauses on hover, static on reduced motion) */}
      <div className="border-y border-warm-oat-border py-lg mb-xl sm:mb-2xl text-center">
        <p className="font-body text-label-sm text-cocoa-gray mb-sm">
          Direct wholesale delivery corridor
        </p>
        <div className="marquee-viewport overflow-hidden" aria-label={corridorLabel}>
          <div className="marquee-track flex items-center gap-12 whitespace-nowrap font-headline text-title-lg text-espresso-brown">
            <span>{corridorLabel} •</span>
            <span className="marquee-duplicate" aria-hidden="true">
              {corridorLabel} •
            </span>
            <span className="marquee-duplicate" aria-hidden="true">
              {corridorLabel} •
            </span>
            <span className="marquee-duplicate" aria-hidden="true">
              {corridorLabel} •
            </span>
          </div>
        </div>
      </div>

      <Reveal className="max-w-3xl mx-auto">
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-espresso-brown text-center mb-xl">
          Frequently Asked Questions
        </h2>

        <div className="faq-accordion bg-pure-white border border-warm-oat-border rounded-lg divide-y divide-warm-oat-border">
          {FAQ_ITEMS.map((item, idx) => (
            <details key={item.question} className="group px-md sm:px-lg" open={idx === 0}>
              <summary className="flex items-center justify-between gap-md pt-lg pb-lg group-open:pb-sm cursor-pointer list-none">
                <span className="font-body text-title-md text-espresso-brown">
                  {item.question}
                </span>
                <ChevronDown
                  className="w-5 h-5 text-cocoa-gray shrink-0 transition-transform duration-state-change group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="pt-sm pb-xl">
                <p className="font-body text-body-md text-cocoa-gray max-w-[65ch] leading-relaxed">
                  {item.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
