import { useEffect, useRef, useState } from 'react';
import {
  X,
  Minus,
  Plus,
  ShoppingBag,
  BadgeCheck,
  Volume2,
  VolumeX,
  PlayCircle,
  Check,
} from 'lucide-react';
import {
  CATEGORY_LABELS,
  CUPS_PER_BOX,
  formatINR,
  formatPerCup,
} from '../data/constants';
import { useCart } from '../context/CartContext';

export default function QuickViewModal({ product, onClose }) {
  const dialogRef = useRef(null);
  const pressedOutsideRef = useRef(false);
  const { addItem } = useCart();

  const [activeIndex, setActiveIndex] = useState(0);
  const [muted, setMuted] = useState(true);
  const [qty, setQty] = useState(1);
  const [addedLabel, setAddedLabel] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (product) {
      setActiveIndex(0);
      setMuted(true);
      setQty(Math.max(1, Number(product.moq) || 1));
      setAddedLabel('');
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [product]);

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

  if (!product) {
    return <dialog ref={dialogRef} className="hidden" />;
  }

  const moq = Math.max(1, Number(product.moq) || 1);
  const mediaList = product.media?.length
    ? product.media
    : [{ type: 'image', url: '/images/cup-shahi-kesar.jpg' }];
  const activeMedia = mediaList[activeIndex] || mediaList[0];

  const handleAdd = () => {
    addItem(product, qty);
    setAddedLabel(`Added ${qty} ${qty === 1 ? 'Box' : 'Boxes'}`);
    setTimeout(() => setAddedLabel(''), 1200);
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="quick-view-title"
      onClose={() => onClose()}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="bg-pure-white border border-warm-oat-border rounded-lg max-w-4xl w-[calc(100%-2rem)] p-lg md:p-xl text-espresso-brown m-auto shadow-none"
    >
      {/* Close Button */}
      <button
        type="button"
        aria-label="Close product quick-view"
        onClick={() => dialogRef.current?.close()}
        className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-ivory-cream border border-warm-oat-border hover:border-espresso-brown text-espresso-brown flex items-center justify-center transition-colors duration-state-change"
      >
        <X className="w-[18px] h-[18px]" aria-hidden="true" />
      </button>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-xl items-start">
        {/* Left Column: Multi-Media Gallery */}
        <div className="md:col-span-6 flex flex-col gap-md">
          <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden bg-ivory-cream border border-warm-oat-border">
            {activeMedia.type === 'video' ? (
              <>
                <video
                  key={activeMedia.url}
                  src={activeMedia.url}
                  muted={muted}
                  autoPlay
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setMuted((m) => !m)}
                  aria-label={muted ? 'Unmute video' : 'Mute video'}
                  className="absolute bottom-3 right-3 inline-flex items-center gap-xs rounded-full bg-espresso-brown/90 text-on-primary px-sm py-xs font-body text-label-sm transition-opacity duration-state-change hover:bg-espresso-brown"
                >
                  {muted ? (
                    <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{muted ? 'Video • Muted' : 'Video • Sound On'}</span>
                </button>
              </>
            ) : (
              <img
                src={activeMedia.url}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            )}
          </div>

          {/* Clickable Thumbnails */}
          {mediaList.length > 1 && (
            <div
              className="grid grid-cols-5 gap-sm"
              role="list"
              aria-label="Product media thumbnails"
            >
              {mediaList.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={`${item.url}-${idx}`}
                    type="button"
                    onClick={() => {
                      setActiveIndex(idx);
                      setMuted(true);
                    }}
                    aria-label={
                      item.type === 'video'
                        ? `Play video ${idx + 1}`
                        : `View photo ${idx + 1}`
                    }
                    aria-pressed={isSelected}
                    className={`relative aspect-square rounded-md overflow-hidden bg-ivory-cream transition-colors duration-state-change ${
                      isSelected
                        ? 'border-2 border-terracotta-orange'
                        : 'border border-warm-oat-border hover:border-espresso-brown'
                    }`}
                  >
                    {item.type === 'video' ? (
                      <>
                        <video
                          src={item.url}
                          muted
                          playsInline
                          preload="metadata"
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute inset-0 flex items-center justify-center bg-espresso-brown/35 text-on-primary">
                          <PlayCircle className="w-5 h-5" aria-hidden="true" />
                        </span>
                      </>
                    ) : (
                      <img
                        src={item.url}
                        alt={`${product.name} view ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Column: Details */}
        <div className="md:col-span-6 flex flex-col gap-md">
          <div className="flex flex-col items-start gap-xs pr-8">
            <span className="font-body text-label-sm bg-terracotta-tint text-terracotta-hover px-md py-xs rounded-full">
              {CATEGORY_LABELS[product.category] || 'Desi Volume Line'}
            </span>
            <h1
              id="quick-view-title"
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-espresso-brown text-balance"
            >
              {product.name}
            </h1>
          </div>

          {/* Capacity & Dietary Pills */}
          <div className="flex flex-wrap items-center gap-xs">
            <span className="font-body text-label-sm bg-ivory-cream border border-warm-oat-border text-espresso-brown px-md py-xs rounded-full tabular-nums">
              {product.capacityMl}ml
            </span>
            {(product.dietaryTags || []).map((tag) => (
              <span
                key={tag}
                className="font-body text-label-sm bg-ivory-cream border border-warm-oat-border text-espresso-brown px-md py-xs rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Description */}
          {product.description && (
            <p className="font-body text-body-md text-cocoa-gray text-pretty">
              {product.description}
            </p>
          )}

          {/* Best For Tag */}
          {product.bestFor && (
            <div className="flex items-center gap-xs bg-ivory-cream border border-warm-oat-border rounded-md px-md py-sm">
              <BadgeCheck
                className="w-[18px] h-[18px] text-terracotta-hover shrink-0"
                aria-hidden="true"
              />
              <span className="font-body text-label-lg text-espresso-brown">
                Best For: {product.bestFor}
              </span>
            </div>
          )}

          {/* Pricing & MOQ */}
          <div className="pt-sm border-t border-warm-oat-border flex flex-col gap-xs">
            <p className="font-headline text-title-lg text-espresso-brown tabular-nums">
              {formatINR(product.pricePerBox)} / box of {CUPS_PER_BOX} •{' '}
              {formatPerCup(product.pricePerBox)}/cup
            </p>
            <p className="font-body text-label-sm text-cocoa-gray">
              MOQ: Min. {moq} {moq === 1 ? 'box' : 'boxes'} ({moq * CUPS_PER_BOX} cups)
            </p>
          </div>

          {/* Quantity Stepper + Full-Width Terracotta CTA */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-md pt-xs">
            <div className="inline-flex items-center justify-between border border-warm-oat-border rounded-full px-sm py-xs gap-md bg-ivory-cream shrink-0">
              <button
                type="button"
                disabled={qty <= moq}
                onClick={() => setQty((cur) => Math.max(moq, cur - 1))}
                aria-label="Decrease box quantity"
                className="w-9 h-9 rounded-full hover:bg-pure-white text-espresso-brown flex items-center justify-center transition-colors duration-state-change disabled:opacity-35 disabled:cursor-not-allowed"
              >
                <Minus className="w-[18px] h-[18px]" aria-hidden="true" />
              </button>
              <span className="font-body text-title-md text-espresso-brown tabular-nums min-w-[24px] text-center">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((cur) => cur + 1)}
                aria-label="Increase box quantity"
                className="w-9 h-9 rounded-full hover:bg-pure-white text-espresso-brown flex items-center justify-center transition-colors duration-state-change"
              >
                <Plus className="w-[18px] h-[18px]" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className={`flex-1 inline-flex items-center justify-center gap-sm rounded-full px-lg py-md font-body text-label-lg transition-colors duration-state-change ${
                addedLabel
                  ? 'bg-whatsapp-green text-on-primary'
                  : 'bg-terracotta-orange hover:bg-terracotta-hover text-on-primary'
              }`}
            >
              {addedLabel ? (
                <>
                  <Check className="w-[18px] h-[18px]" aria-hidden="true" />
                  <span>{addedLabel}</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-[18px] h-[18px]" aria-hidden="true" />
                  <span>Add to Bulk Cart</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
