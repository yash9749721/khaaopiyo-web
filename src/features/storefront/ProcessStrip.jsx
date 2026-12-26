import { Coffee, CupSoda, Cookie } from 'lucide-react';
import { Reveal } from '../../components/motion';

const STEPS = [
  {
    icon: Coffee,
    title: '1. Pour hot chai or coffee',
    description: 'Built for masala chai, filter coffee, or espresso.',
  },
  {
    icon: CupSoda,
    title: '2. Sip cleanly',
    description: 'Subtle roasted aroma infusion with every sip.',
  },
  {
    icon: Cookie,
    title: '3. Bite the crunchy cup',
    description: 'Crisp biscuit finish with zero trash left behind.',
  },
];

export default function ProcessStrip() {
  return (
    <section className="max-w-[1440px] w-full mx-auto px-md sm:px-lg pb-xl sm:pb-2xl">
      <Reveal className="bg-pure-white border border-warm-oat-border rounded-lg p-md sm:p-lg md:p-xl">
        <div className="flex flex-col items-start gap-xs pb-lg border-b border-warm-oat-border">
          <h2 className="font-headline text-headline-md text-espresso-brown">
            Sip. Bite. Repeat.
          </h2>
          <p className="font-body text-body-md text-cocoa-gray max-w-prose">
            Dense baked biscuit walls crafted for clean serving—no plastic lining, no papery aftertaste.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-md sm:gap-lg pt-md sm:pt-lg">
          {STEPS.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex items-center gap-md">
              <div className="w-11 h-11 rounded-full bg-ivory-cream border border-warm-oat-border flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-terracotta-hover" aria-hidden="true" />
              </div>
              <div>
                <p className="font-body text-title-md text-espresso-brown">{title}</p>
                <p className="font-body text-body-md text-cocoa-gray">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
