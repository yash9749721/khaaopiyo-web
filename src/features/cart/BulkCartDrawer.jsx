import { X, Trash2, ShoppingBag } from 'lucide-react';
import { PRICING } from '../../constants/catalog';
import { buildCartOrderMessage, buildWhatsAppUrl } from '../../api';
import { formatInr } from '../../utils';
import { useNativeDialog } from '../../hooks';
import { useCart } from '../../store';
import {
  BUTTON_BASE,
  BUTTON_VARIANTS,
  EmptyState,
  QuantityStepper,
  ToggleSwitch,
  WhatsAppIcon,
} from '../../components/ui';

export default function BulkCartDrawer() {
  const {
    items,
    sleeveEnabled,
    sleeveText,
    city,
    totals,
    isDrawerOpen,
    closeDrawer,
    updateBoxes,
    removeItem,
    setSleeveEnabled,
    setSleeveText,
    setCity,
  } = useCart();

  const { dialogRef, pointerHandlers } = useNativeDialog(isDrawerOpen);

  const whatsappUrl =
    items.length > 0
      ? buildWhatsAppUrl(
          buildCartOrderMessage({ items, sleeveEnabled, sleeveText, city })
        )
      : '#';

  const canCheckout = items.length > 0 && whatsappUrl !== '#';
  const sleeveLiveCost = Math.round(totals.totalCups * PRICING.sleevePricePerCup);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="bulk-cart-title"
      onClose={closeDrawer}
      {...pointerHandlers}
      className="drawer-animated fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-dvh w-full max-w-md isolate bg-pure-white/80 backdrop-blur-2xl border-l border-pure-white ring-1 ring-warm-oat-border shadow-2xl p-0 text-espresso-brown overflow-hidden"
    >
      {/* Subtle warm ambient glows behind frosted cart cards */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden -z-10">
        <div className="absolute top-12 right-8 w-64 h-64 rounded-full bg-terracotta-orange/20 blur-3xl" />
        <div className="absolute bottom-16 left-4 w-56 h-56 rounded-full bg-kraft-paper/55 blur-3xl" />
      </div>

      <div className="relative flex flex-col h-full justify-between">
        <header className="bg-pure-white/75 backdrop-blur-xl border-b border-warm-oat-border px-md sm:px-lg py-md flex items-center justify-between gap-md shrink-0">
          <div className="flex flex-col gap-xs">
            <h1 id="bulk-cart-title" className="font-headline text-headline-md text-espresso-brown">
              Your Bulk Order
            </h1>
            <span className="inline-flex items-center self-start rounded-full bg-terracotta-tint text-terracotta-hover font-body text-label-sm px-sm py-xs tabular-nums">
              {totals.totalBoxes} {totals.totalBoxes === 1 ? 'Box' : 'Boxes'} •{' '}
              {totals.totalCups.toLocaleString('en-IN')} Cups
            </span>
          </div>

          <button
            type="button"
            aria-label="Close bulk cart drawer"
            onClick={() => dialogRef.current?.close()}
            className="w-9 h-9 rounded-full bg-pure-white/90 border border-warm-oat-border hover:border-espresso-brown text-espresso-brown flex items-center justify-center transition-colors duration-state-change"
          >
            <X className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-md sm:px-lg py-md sm:py-lg flex flex-col gap-md sm:gap-lg">
          <section aria-label="Cart items" className="flex flex-col gap-sm">
            {items.length === 0 ? (
              <EmptyState
                icon={ShoppingBag}
                description="No boxes added yet. Pick your flavors from the catalog to build a bulk order."
              />
            ) : (
              items.map((item) => (
                <article
                  key={item.id}
                  className="bg-pure-white/85 backdrop-blur-md border border-pure-white ring-1 ring-warm-oat-border rounded-xl p-md shadow-sm flex items-center gap-md"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 rounded-lg object-cover border border-warm-oat-border shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col gap-xs">
                    <div className="flex items-start justify-between gap-sm">
                      <h2 className="font-headline text-title-md text-espresso-brown leading-snug">
                        {item.name}
                      </h2>
                      <button
                        type="button"
                        aria-label={`Remove ${item.name}`}
                        onClick={() => removeItem(item.id)}
                        className="text-cocoa-gray hover:text-espresso-brown p-xs rounded-full transition-colors duration-state-change shrink-0"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-sm">
                      <span className="font-body text-label-sm text-cocoa-gray tabular-nums">
                        {formatInr(item.pricePerBox)}/box • Min. {item.moq}
                      </span>

                      <QuantityStepper
                        value={item.boxes}
                        min={item.moq}
                        onChange={(next) => updateBoxes(item.id, next)}
                        itemName={item.name}
                        size="sm"
                      />
                    </div>
                  </div>
                </article>
              ))
            )}
          </section>

          <section
            aria-label="Custom sleeve add-on"
            className="bg-pure-white/85 backdrop-blur-md border border-pure-white ring-1 ring-warm-oat-border rounded-xl p-md shadow-sm flex flex-col gap-md"
          >
            <div className="flex items-start justify-between gap-md">
              <div className="flex flex-col gap-xs">
                <span className="font-body text-title-md text-espresso-brown">
                  Add Custom Brand / Wedding Sleeves (+₹{PRICING.sleevePricePerCup.toFixed(2)}/cup)
                </span>
                <span className="font-body text-label-sm text-terracotta-hover tabular-nums">
                  {sleeveEnabled
                    ? `+${formatInr(sleeveLiveCost)} for ${totals.totalCups.toLocaleString(
                        'en-IN'
                      )} cups`
                    : 'Custom sleeves disabled'}
                </span>
              </div>

              <ToggleSwitch
                checked={sleeveEnabled}
                onChange={setSleeveEnabled}
                ariaLabel="Toggle custom brand or wedding sleeves"
              />
            </div>

            {sleeveEnabled && (
              <div className="flex flex-col gap-xs">
                <label
                  htmlFor="drawer-sleeve-name"
                  className="font-body text-label-sm text-cocoa-gray"
                >
                  Sleeve Print Name (Optional)
                </label>
                <input
                  id="drawer-sleeve-name"
                  type="text"
                  maxLength={40}
                  value={sleeveText}
                  onChange={(e) => setSleeveText(e.target.value)}
                  placeholder="e.g. Cafe Name or #WeddingHashtag"
                  className="w-full rounded-md bg-ivory-cream/80 border border-warm-oat-border px-md py-sm text-body-md text-espresso-brown placeholder:text-cocoa-gray focus:border-terracotta-orange focus:ring-1 focus:ring-terracotta-orange"
                />
              </div>
            )}
          </section>

          <section aria-label="Delivery city">
            <label className="flex flex-col gap-xs">
              <span className="font-body text-label-lg text-espresso-brown">Delivery City</span>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g., Gurugram, Bhiwani, Delhi"
                className="w-full rounded-md bg-pure-white/90 border border-warm-oat-border px-md py-sm text-body-md text-espresso-brown placeholder:text-cocoa-gray focus:border-terracotta-orange focus:ring-1 focus:ring-terracotta-orange"
              />
            </label>
          </section>
        </div>

        <footer className="bg-pure-white/85 backdrop-blur-xl border-t border-warm-oat-border px-md sm:px-lg pt-md pb-[max(1rem,env(safe-area-inset-bottom))] flex flex-col gap-md shrink-0">
          <div className="flex flex-col gap-xs">
            <div className="flex items-center justify-between">
              <span className="font-body text-body-md text-cocoa-gray">Cups Subtotal</span>
              <span className="font-body text-body-md text-espresso-brown tabular-nums">
                {formatInr(totals.cupsSubtotal)}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="font-body text-body-md text-cocoa-gray">Custom Sleeves Total</span>
              <span className="font-body text-body-md text-espresso-brown tabular-nums">
                {totals.sleevesCost > 0 ? `+${formatInr(totals.sleevesCost)}` : '₹0'}
              </span>
            </div>

            <div className="border-t border-warm-oat-border my-xs" />

            <div className="flex items-baseline justify-between">
              <span className="font-body text-title-md text-espresso-brown">
                Estimated Total
              </span>
              <span className="font-headline text-headline-md text-espresso-brown tabular-nums">
                {formatInr(totals.grandTotal)}
              </span>
            </div>

            <p className="font-body text-label-sm text-cocoa-gray">
              1 box = {PRICING.cupsPerBox} cups • Delivery charges confirmed on WhatsApp
            </p>
          </div>

          {canCheckout ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${BUTTON_BASE} ${BUTTON_VARIANTS.primaryLg} shadow-lg shadow-terracotta-orange/25 w-full`}
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>Send Order on WhatsApp</span>
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="w-full inline-flex items-center justify-center gap-sm rounded-full bg-warm-oat-border text-cocoa-gray px-lg py-md font-body text-label-lg cursor-not-allowed"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>Send Order on WhatsApp</span>
            </button>
          )}
        </footer>
      </div>
    </dialog>
  );
}
