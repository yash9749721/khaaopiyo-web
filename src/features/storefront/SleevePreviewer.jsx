import { PRICING } from '../../constants/catalog';
import { useCart } from '../../store';
import { ToggleSwitch } from '../../components/ui';

export default function SleevePreviewer() {
  const { sleeveEnabled, sleeveText, setSleeveEnabled, setSleeveText } = useCart();
  const displayText = sleeveText.trim() || 'Your Brand Name';
  const sleevePrice = PRICING.sleevePricePerCup.toFixed(2);
  const toggleId = 'custom-sleeve-toggle';

  return (
    <section id="custom-sleeves" className="max-w-[1440px] w-full mx-auto px-md sm:px-lg pb-2xl sm:pb-3xl">
      <div className="bg-pure-white border border-warm-oat-border rounded-lg p-md sm:p-lg md:p-xl grid grid-cols-1 lg:grid-cols-12 gap-lg lg:gap-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-md">
          <div className="flex flex-col gap-xs">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-espresso-brown">
              Custom Kraft Paper Sleeves
            </h2>
            <p className="font-body text-body-md text-cocoa-gray max-w-prose">
              Put your cafe logo, brand tagline, or wedding hashtag on every cup served.
            </p>
          </div>

          {/* Step 1: Enable toggle FIRST */}
          <div className="flex items-start gap-md p-md rounded-md bg-ivory-cream border border-warm-oat-border">
            <div className="pt-0.5 shrink-0">
              <ToggleSwitch
                id={toggleId}
                checked={sleeveEnabled}
                onChange={setSleeveEnabled}
                ariaLabel="Add Custom Printed Sleeve"
              />
            </div>
            <label htmlFor={toggleId} className="flex flex-col cursor-pointer">
              <span className="font-body text-title-md text-espresso-brown">
                Add Custom Printed Sleeve
              </span>
              <span className="font-body text-label-sm text-cocoa-gray">
                +₹{sleevePrice}/cup • Food-safe soy ink print • Synced with Bulk Cart &amp; Wedding Inquiry
              </span>
            </label>
          </div>

          {/* Step 2: Configure sleeve text only when enabled */}
          {sleeveEnabled && (
            <label className="flex flex-col gap-xs">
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
          )}
        </div>

        {/* Live Cup Preview — strictly mirrors toggle state */}
        <div className="lg:col-span-6 flex items-center justify-center bg-ivory-cream border border-warm-oat-border rounded-lg p-lg sm:p-xl">
          <div className="flex flex-col items-center gap-md">
            <div className="relative w-44 flex flex-col items-center">
              <div className="w-40 h-4 rounded-full bg-kraft-paper border border-kraft-border" />
              <div className="w-36 h-44 bg-pure-white border-x border-b border-kraft-border rounded-b-xl flex flex-col items-center justify-center relative overflow-hidden">
                {sleeveEnabled ? (
                  <div className="w-full py-lg px-md bg-kraft-paper border-y border-kraft-border flex flex-col items-center justify-center text-center">
                    <span className="font-headline text-title-lg text-espresso-brown leading-tight break-words w-full">
                      {displayText}
                    </span>
                    <span className="font-body text-label-sm text-cocoa-gray mt-xs">
                      KHAAOPIYO · Edible cup
                    </span>
                  </div>
                ) : (
                  <span className="font-body text-label-sm text-cocoa-gray/70 px-md text-center">
                    Plain unbranded cup
                  </span>
                )}
              </div>
            </div>
            <p className="font-body text-label-sm text-cocoa-gray text-center">
              {sleeveEnabled
                ? `Live preview • Custom kraft sleeve enabled (+₹${sleevePrice}/cup)`
                : `Unbranded cup • Toggle sleeve on above to preview (+₹${sleevePrice}/cup)`}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
