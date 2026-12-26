import { useEffect, useState } from 'react';
import {
  X,
  ShoppingBag,
  BadgeCheck,
  Volume2,
  VolumeX,
  PlayCircle,
  Check,
} from 'lucide-react';
import { BRAND, CATEGORY_LABELS, PRICING } from '../../constants/catalog';
import { formatBoxesLabel, formatInr, formatPerCup } from '../../utils';
import { useNativeDialog } from '../../hooks';
import { useCart, useToast } from '../../store';
import {
  BUTTON_BASE,
  BUTTON_VARIANTS,
  QuantityStepper,
} from '../../components/ui';

export default function QuickViewModal({ product, onClose }) {
  const { dialogRef, pointerHandlers } = useNativeDialog(Boolean(product));
  const { addItem } = useCart();
  const { showToast } = useToast();

  const [activeIndex, setActiveIndex] = useState(0);
  const [muted, setMuted] = useState(true);
  const [qty, setQty] = useState(1);
  const [addedLabel, setAddedLabel] = useState('');

  useEffect(() => {
    if (!product) return;
    setActiveIndex(0);
    setMuted(true);
    setQty(Math.max(1, Number(product.moq) || 1));
    setAddedLabel('');
  }, [product]);

  if (!product) {
    return <dialog ref={dialogRef} className="hidden" />;
  }

  const moq = Math.max(1, Number(product.moq) || 1);
  const mediaList = product.media?.length
    ? product.media
    : [{ type: 'image', url: BRAND.fallbackProductImageUrl }];
  const activeMedia = mediaList[activeIndex] || mediaList[0];

  const handleAdd = () => {
    addItem(product, qty);
    showToast({
      type: 'success',
      message: `Added ${formatBoxesLabel(qty)} of ${product.name} to cart`,
      durationMs: 2400,
    });
    setAddedLabel(`Added ${qty} ${qty === 1 ? 'Box' : 'Boxes'}`);
    window.setTimeout(() => setAddedLabel(''), 1200);
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="quick-view-title"
      onClose={onClose}
      {...pointerHandlers}
      className="modal-animated bg-pure-white border border-warm-oat-border rounded-lg max-w-4xl w-[calc(100%-1rem)] sm:w-[calc(100%-2rem)] max-h-[92dvh] overflow-y-auto p-md sm:p-lg md:p-xl text-espresso-brown m-auto shadow-none"
    >
      <button
        type="button"
        aria-label="Close product quick-view"
        onClick={() => dialogRef.current?.close()}
        className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-ivory-cream border border-warm-oat-border hover:border-espresso-brown text-espresso-brown flex items-center justify-center transition-colors duration-state-change"
      >
        <X className="w-[18px] h-[18px]" aria-hidden="true" />
      </button>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-lg md:gap-xl items-start">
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
                  onClick={() => setMuted((prev) => !prev)}
                  aria-label={muted ? 'Unmute video' : 'Mute video'}
                  className="absolute bottom-3 right-3 inline-flex items-center gap-xs rounded-full bg-espresso-brown/90 text-on-primary px-sm py-xs font-body text-label-sm hover:bg-espresso-brown transition-colors duration-state-change"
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
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = BRAND.fallbackProductImageUrl;
                }}
                className="w-full h-full object-cover"
              />
            )}
          </div>

          {mediaList.length > 1 && (
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-sm" role="list" aria-label="Product media thumbnails">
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
                      item.type === 'video' ? `Play video ${idx + 1}` : `View photo ${idx + 1}`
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

        <div className="md:col-span-6 flex flex-col gap-md">
          <div className="flex flex-col items-start gap-xs pr-8">
            <span className="font-body text-label-sm bg-terracotta-tint text-terracotta-hover px-md py-xs rounded-full">
              {CATEGORY_LABELS[product.category] || CATEGORY_LABELS.desi}
            </span>
            <h1
              id="quick-view-title"
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-espresso-brown text-balance"
            >
              {product.name}
            </h1>
          </div>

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

          {product.description && (
            <p className="font-body text-body-md text-cocoa-gray text-pretty">
              {product.description}
            </p>
          )}

          {product.bestFor && (
            <div className="flex items-center gap-xs bg-ivory-cream border border-warm-oat-border rounded-md px-md py-sm">
              <BadgeCheck className="w-[18px] h-[18px] text-terracotta-hover shrink-0" aria-hidden="true" />
              <span className="font-body text-label-lg text-espresso-brown">
                Best For: {product.bestFor}
              </span>
            </div>
          )}

          <div className="pt-sm border-t border-warm-oat-border flex flex-col gap-xs">
            <p className="font-headline text-title-lg text-espresso-brown tabular-nums">
              {formatInr(product.pricePerBox)} / box of {PRICING.cupsPerBox} •{' '}
              {formatPerCup(product.pricePerBox)}/cup
            </p>
            <p className="font-body text-label-sm text-cocoa-gray">
              MOQ: Min. {formatBoxesLabel(moq)} ({moq * PRICING.cupsPerBox} cups)
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-md pt-xs">
            <QuantityStepper
              value={qty}
              min={moq}
              onChange={setQty}
              itemName={product.name}
              size="lg"
              className="justify-between px-sm shrink-0"
            />

            <button
              type="button"
              onClick={handleAdd}
              className={`${BUTTON_BASE} flex-1 ${
                addedLabel
                  ? 'bg-whatsapp-green text-on-primary px-lg py-md'
                  : BUTTON_VARIANTS.primaryLg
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
