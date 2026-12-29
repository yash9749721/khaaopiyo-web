import { useState } from 'react';
import { BRAND, PRICING } from '../../constants/catalog';
import { useCart } from '../../store';
import { InfinityMark, OptimizedImage, ToggleSwitch } from '../../components/ui';
import { Reveal, SteamWisps } from '../../components/motion';

export default function SleevePreviewer() {
  const { sleeveEnabled, sleeveText, setSleeveEnabled, setSleeveText } = useCart();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const displayText = sleeveText.trim() || 'Your Brand Name';
  const sleevePrice = PRICING.sleevePricePerCup.toFixed(2);
  const toggleId = 'custom-sleeve-toggle';

  // Scale text smoothly so short and long names stay centered inside the kraft sleeve
  const printSizeClass =
    displayText.length > 22
      ? 'text-[14px] sm:text-[16px]'
      : displayText.length > 14
      ? 'text-[16px] sm:text-[19px]'
      : 'text-[19px] sm:text-[22px]';

  const handleCupMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-py * 18).toFixed(2)),
      rotateY: Number((px * 20).toFixed(2)),
    });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0 });

  return (
    <section
      id="custom-sleeves"
      className="scroll-mt-20 max-w-[1440px] w-full mx-auto px-md sm:px-lg pb-2xl sm:pb-3xl"
    >
      <Reveal className="bg-pure-white border border-warm-oat-border rounded-lg p-md sm:p-lg md:p-xl grid grid-cols-1 lg:grid-cols-12 gap-lg lg:gap-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-md">
          <div className="flex flex-col gap-xs">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-espresso-brown">
              Custom Kraft Paper Sleeves
            </h2>
            <p className="font-body text-body-md text-cocoa-gray max-w-prose">
              Put your cafe logo, brand tagline, or wedding hashtag on every cup served.
            </p>
          </div>

          {/* Step 1: Enable toggle */}
          <div className="flex items-start gap-md p-md rounded-md bg-ivory-cream border border-warm-oat-border">
            <div className="pt-0.5 shrink-0">
              <ToggleSwitch
                id={toggleId}
                checked={sleeveEnabled}
                onChange={setSleeveEnabled}
                externalLabel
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

        {/* Real Photorealistic Cup + Live Printed Kraft Sleeve Preview */}
        <div
          onPointerMove={handleCupMove}
          onPointerLeave={resetTilt}
          className="lg:col-span-6 flex flex-col items-center justify-center bg-[#F4F0E9] border border-warm-oat-border rounded-lg p-md sm:p-lg gap-sm overflow-hidden"
          style={{ perspective: '900px' }}
        >
          <div
            className="relative w-full max-w-[360px] aspect-square transition-transform duration-200 ease-out select-none"
            style={{
              transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              transformStyle: 'preserve-3d',
            }}
          >
            <OptimizedImage
              src={sleeveEnabled ? BRAND.cupWithSleeveUrl : BRAND.cupPlainUrl}
              alt={
                sleeveEnabled
                  ? `KHAAOPIYO edible biscuit cup with custom kraft sleeve printed with ${displayText}`
                  : 'Plain unbranded KHAAOPIYO edible biscuit cup filled with masala chai'
              }
              width={560}
              height={560}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover rounded-lg pointer-events-none"
            />
            <SteamWisps tone="light-bg" className="left-1/2 -translate-x-1/2 top-[4%]" />

            {/* Soy-ink style customizable text mapped directly onto the blank kraft band */}
            {sleeveEnabled && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute z-10 flex flex-col items-center justify-center text-center px-1"
                style={{
                  top: '46.5%',
                  left: '31.5%',
                  width: '36%',
                  height: '24%',
                  transform: 'translateZ(8px)',
                }}
              >
                <span
                  className={`font-headline font-semibold text-espresso-brown/90 leading-[1.12] break-words max-w-full mix-blend-multiply ${printSizeClass}`}
                >
                  {displayText}
                </span>
                <span className="inline-flex items-baseline gap-1 font-body text-[8.5px] sm:text-[9.5px] font-semibold tracking-wide text-espresso-brown/80 mt-1.5 whitespace-nowrap mix-blend-multiply">
                  <span className="inline-flex items-start leading-none">
                    <span>KHAAOPIYO</span>
                    <InfinityMark size="xs" monochrome className="ml-[1px] -mt-[1px] opacity-85" />
                  </span>
                  <span>· Edible cup</span>
                </span>
              </div>
            )}
          </div>

          <p className="font-body text-label-sm text-cocoa-gray text-center">
            {sleeveEnabled
              ? `Live 3D preview • Move cursor to tilt (+₹${sleevePrice}/cup)`
              : `Unbranded cup • Toggle sleeve on above to preview (+₹${sleevePrice}/cup)`}
          </p>
        </div>
      </Reveal>
    </section>
  );
}
