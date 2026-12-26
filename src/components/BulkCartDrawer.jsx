import { useEffect, useRef } from 'react';
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { CUPS_PER_BOX, SLEEVE_PRICE_PER_CUP, formatINR } from '../data/constants';
import { buildCartWhatsAppMessage, buildWhatsAppUrl } from '../lib/whatsapp';

export default function BulkCartDrawer() {
  const dialogRef = useRef(null);
  const pressedOutsideRef = useRef(false);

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

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isDrawerOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isDrawerOpen && dialog.open) {
      dialog.close();
    }
  }, [isDrawerOpen]);

  // Fallback light-dismiss for browsers without <dialog closedby="any">
  const handlePointerDown = (e) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const rect = dialog.getBoundingClientRect();
    pressedOutsideRef.current =
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom;
  };

  const handlePointerUp = (e) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const rect = dialog.getBoundingClientRect();
    const isOutside =
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom;
    if (pressedOutsideRef.current && isOutside) {
      dialog.close();
    }
    pressedOutsideRef.current = false;
  };

  const whatsappUrl =
    items.length > 0
      ? buildWhatsAppUrl(
          buildCartWhatsAppMessage({ items, sleeveEnabled, sleeveText, city })
        )
      : '#';

  const sleeveLiveCost = Math.round(totals.totalCups * SLEEVE_PRICE_PER_CUP);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="bulk-cart-title"
      onClose={closeDrawer}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-dvh w-full max-w-md bg-ivory-cream border-l border-warm-oat-border p-0 text-espresso-brown"
    >
      <div className="flex flex-col h-full justify-between">
        {/* Sticky Header */}
        <header className="bg-pure-white border-b border-warm-oat-border px-lg py-md flex items-center justify-between gap-md shrink-0">
          <div className="flex flex-col gap-xs">
            <h1
              id="bulk-cart-title"
              className="font-headline text-headline-md text-espresso-brown"
            >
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
            className="w-9 h-9 rounded-full bg-ivory-cream border border-warm-oat-border hover:border-espresso-brown text-espresso-brown flex items-center justify-center transition-colors duration-state-change"
          >
            <X className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </header>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-lg py-lg flex flex-col gap-lg">
          {/* Itemized List */}
          <section aria-label="Cart items" className="flex flex-col gap-sm">
            {items.length === 0 ? (
              <div className="bg-pure-white border border-warm-oat-border rounded-lg p-lg text-center flex flex-col items-center gap-sm">
                <div className="w-11 h-11 rounded-full bg-ivory-cream border border-warm-oat-border flex items-center justify-center text-cocoa-gray">
                  <ShoppingBag className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="font-body text-body-md text-cocoa-gray">
                  No boxes added yet. Pick your flavors from the catalog to build a bulk order.
                </p>
              </div>
            ) : (
              items.map((item) => (
                <article
                  key={item.id}
                  className="bg-pure-white border border-warm-oat-border rounded-lg p-md flex items-center gap-md"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 rounded-md object-cover border border-warm-oat-border shrink-0"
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
                        {formatINR(item.pricePerBox)}/box • Min. {item.moq}
                      </span>

                      <div className="inline-flex items-center border border-warm-oat-border rounded-full px-xs py-xs gap-xs bg-ivory-cream">
                        <button
                          type="button"
                          aria-label={`Decrease boxes for ${item.name}`}
                          disabled={item.boxes <= item.moq}
                          onClick={() => updateBoxes(item.id, item.boxes - 1)}
                          className="w-7 h-7 rounded-full hover:bg-pure-white text-espresso-brown flex items-center justify-center transition-colors duration-state-change disabled:opacity-35 disabled:cursor-not-allowed"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="font-body text-label-lg text-espresso-brown tabular-nums min-w-[20px] text-center">
                          {item.boxes}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase boxes for ${item.name}`}
                          onClick={() => updateBoxes(item.id, item.boxes + 1)}
                          className="w-7 h-7 rounded-full hover:bg-pure-white text-espresso-brown flex items-center justify-center transition-colors duration-state-change"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))
            )}
          </section>

          {/* Custom Brand / Wedding Sleeve Add-On */}
          <section
            aria-label="Custom sleeve add-on"
            className="bg-pure-white border border-warm-oat-border rounded-lg p-md flex flex-col gap-md"
          >
            <div className="flex items-start justify-between gap-md">
              <div className="flex flex-col gap-xs">
                <span className="font-body text-title-md text-espresso-brown">
                  Add Custom Brand / Wedding Sleeves (+₹1.50/cup)
                </span>
                <span className="font-body text-label-sm text-terracotta-hover tabular-nums">
                  {sleeveEnabled
                    ? `+${formatINR(sleeveLiveCost)} for ${totals.totalCups.toLocaleString(
                        'en-IN'
                      )} cups`
                    : 'Custom sleeves disabled'}
                </span>
              </div>

              <label className="relative inline-flex items-center cursor-pointer shrink-0">
                <input
                  type="checkbox"
                  checked={sleeveEnabled}
                  onChange={(e) => setSleeveEnabled(e.target.checked)}
                  className="sr-only peer"
                />
                <span className="w-11 h-6 bg-warm-oat-border rounded-full peer peer-checked:bg-terracotta-orange transition-colors duration-state-change after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-pure-white after:rounded-full after:h-5 after:w-5 after:transition-transform after:duration-state-change peer-checked:after:translate-x-5" />
              </label>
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
                  className="w-full rounded-md bg-ivory-cream border border-warm-oat-border px-md py-sm text-body-md text-espresso-brown placeholder:text-cocoa-gray focus:border-terracotta-orange focus:ring-1 focus:ring-terracotta-orange"
                />
              </div>
            )}
          </section>

          {/* Delivery City Input */}
          <section aria-label="Delivery city">
            <label className="flex flex-col gap-xs">
              <span className="font-body text-label-lg text-espresso-brown">
                Delivery City
              </span>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g., Gurugram, Bhiwani, Delhi"
                className="w-full rounded-md bg-pure-white border border-warm-oat-border px-md py-sm text-body-md text-espresso-brown placeholder:text-cocoa-gray focus:border-terracotta-orange focus:ring-1 focus:ring-terracotta-orange"
              />
            </label>
          </section>
        </div>

        {/* Sticky Footer Summary */}
        <footer className="bg-pure-white border-t border-warm-oat-border px-lg py-md flex flex-col gap-md shrink-0">
          <div className="flex flex-col gap-xs">
            <div className="flex items-center justify-between">
              <span className="font-body text-body-md text-cocoa-gray">
                Cups Subtotal
              </span>
              <span className="font-body text-body-md text-espresso-brown tabular-nums">
                {formatINR(totals.cupsSubtotal)}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="font-body text-body-md text-cocoa-gray">
                Custom Sleeves Total
              </span>
              <span className="font-body text-body-md text-espresso-brown tabular-nums">
                {totals.sleevesCost > 0 ? `+${formatINR(totals.sleevesCost)}` : '₹0'}
              </span>
            </div>

            <div className="border-t border-warm-oat-border my-xs" />

            <div className="flex items-baseline justify-between">
              <span className="font-body text-title-md text-espresso-brown">
                Estimated Subtotal
              </span>
              <span className="font-headline text-headline-md text-espresso-brown tabular-nums">
                {formatINR(totals.grandTotal)}
              </span>
            </div>

            <p className="font-body text-label-sm text-cocoa-gray">
              1 box = {CUPS_PER_BOX} cups • Delivery charges confirmed on WhatsApp
            </p>
          </div>

          {items.length > 0 ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-sm rounded-full bg-terracotta-orange hover:bg-terracotta-hover text-on-primary px-lg py-md font-body text-label-lg transition-colors duration-state-change"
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

export function WhatsAppIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      className={`${className} fill-current shrink-0`}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.08c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.14-.97-.32-1.67-.62-2.94-1.27-4.86-4.23-5.01-4.43-.15-.2-1.2-1.59-1.2-3.04 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.83 2.02.9 2.17.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12.99 2.06 1.3 2.36 1.45.3.15.47.12.64-.08.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.34.07.12.07.7-.17 1.38z" />
    </svg>
  );
}
