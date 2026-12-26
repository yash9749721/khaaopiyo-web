import { useCart } from '../context/CartContext';

export default function SleevePreviewer() {
  const { sleeveEnabled, sleeveText, setSleeveEnabled, setSleeveText } = useCart();

  const displayText = sleeveText.trim() || 'Chai Craft Rohtak';

  return (
    <section className="max-w-7xl mx-auto px-lg pb-3xl">
      <div className="bg-pure-white border border-warm-oat-border rounded-lg p-lg md:p-xl grid grid-cols-1 lg:grid-cols-12 gap-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-lg">
          <div className="flex flex-col gap-xs">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-espresso-brown">
              Custom Kraft Paper Sleeves
            </h2>
            <p className="font-body text-body-md text-cocoa-gray">
              Put your cafe logo, brand tagline, or wedding hashtag on every cup served.
            </p>
          </div>

          <label className="flex flex-col gap-sm">
            <span className="font-body text-label-lg text-espresso-brown">
              Enter Cafe Name or Wedding Hashtag
            </span>
            <input
              type="text"
              maxLength={32}
              value={sleeveText}
              onChange={(e) => setSleeveText(e.target.value)}
              placeholder="e.g. Chai Craft Rohtak or #AaravKiRiya"
              className="w-full rounded-md bg-pure-white border border-warm-oat-border px-md py-sm text-body-md text-espresso-brown placeholder:text-cocoa-gray focus:border-terracotta-orange focus:ring-1 focus:ring-terracotta-orange"
            />
          </label>

          <label className="flex items-center justify-between gap-md p-md rounded-md bg-ivory-cream border border-warm-oat-border cursor-pointer">
            <div className="flex flex-col">
              <span className="font-body text-title-md text-espresso-brown">
                Add Custom Printed Sleeve
              </span>
              <span className="font-body text-label-sm text-cocoa-gray">
                +₹1.50/cup • Food-safe soy ink print • Synced with Bulk Cart
              </span>
            </div>
            <input
              type="checkbox"
              checked={sleeveEnabled}
              onChange={(e) => setSleeveEnabled(e.target.checked)}
              className="h-5 w-5 rounded border-warm-oat-border text-terracotta-orange focus:ring-terracotta-orange"
            />
          </label>
        </div>

        {/* Live Minimal Cup + Kraft Sleeve Mockup */}
        <div className="lg:col-span-6 flex items-center justify-center bg-ivory-cream border border-warm-oat-border rounded-lg p-xl">
          <div className="flex flex-col items-center gap-md">
            <div className="relative w-44 flex flex-col items-center">
              {/* Cup Rim & Biscuit Body */}
              <div className="w-40 h-4 rounded-full bg-kraft-paper border border-kraft-border" />
              <div className="w-36 h-44 bg-pure-white border-x border-b border-kraft-border rounded-b-xl flex flex-col items-center justify-center relative overflow-hidden">
                {/* Kraft Paper Sleeve Band */}
                <div
                  className={`w-full py-lg px-md bg-kraft-paper border-y border-kraft-border flex flex-col items-center justify-center text-center transition-opacity duration-state-change ${
                    sleeveEnabled ? 'opacity-100' : 'opacity-25'
                  }`}
                >
                  <span className="font-headline text-title-lg text-espresso-brown leading-tight break-words w-full">
                    {displayText}
                  </span>
                  <span className="font-body text-label-sm text-cocoa-gray mt-xs tracking-wide">
                    KHAAOPIYO • EDIBLE CUP
                  </span>
                </div>
              </div>
            </div>
            <p className="font-body text-label-sm text-cocoa-gray text-center">
              {sleeveEnabled
                ? 'Live preview • Custom kraft sleeve enabled (+₹1.50/cup)'
                : 'Standard unbranded cup • Toggle sleeve on to preview (+₹1.50/cup)'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
