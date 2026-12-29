import { Coffee, CupSoda, Cookie } from 'lucide-react';

const STEPS = [
  {
    icon: Coffee,
    title: '1. Pour hot chai or coffee',
    description: 'Ready for hot masala chai, filter coffee, or espresso.',
  },
  {
    icon: CupSoda,
    title: '2. Sip cleanly',
    description: 'Firm rim with warm aromatic biscuit notes.',
  },
  {
    icon: Cookie,
    title: '3. Bite the crunchy cup',
    description: 'Crisp biscuit finish with zero plastic waste.',
  },
];

export default function ProcessStrip() {
  return (
    <section className="max-w-[1440px] w-full mx-auto px-md sm:px-lg -mt-8 sm:-mt-10 relative z-10 pb-xl sm:pb-2xl">
      <div className="bg-pure-white/75 backdrop-blur-xl border border-pure-white ring-1 ring-warm-oat-border rounded-xl p-md sm:p-lg md:p-xl shadow-[0_12px_36px_rgba(43,22,14,0.06)]">
        <div className="flex flex-col items-start gap-xs pb-md sm:pb-lg border-b border-warm-oat-border">
          <h2 className="font-headline text-headline-md text-espresso-brown">
            Sip. Bite. Repeat.
          </h2>
          <p className="font-body text-body-md text-cocoa-gray max-w-prose">
            Baked with a dense whole-grain biscuit wall—zero plastic lining needed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-md sm:gap-lg pt-md sm:pt-lg">
          {STEPS.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="flex items-center gap-md bg-ivory-cream/75 border border-warm-oat-border rounded-lg p-md"
            >
              <div className="w-11 h-11 rounded-full bg-terracotta-tint text-terracotta-hover flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-body text-title-md text-espresso-brown">{title}</p>
                <p className="font-body text-body-md text-cocoa-gray">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
