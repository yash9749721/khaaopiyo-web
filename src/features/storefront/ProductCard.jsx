import { useState } from 'react';
import { Check, Play } from 'lucide-react';
import { BRAND, PRICING } from '../../constants/catalog';
import { formatBoxesLabel, formatInr, formatPerCup } from '../../utils';
import { useCart, useToast } from '../../store';
import {
  BUTTON_BASE,
  BUTTON_VARIANTS,
  OptimizedImage,
  QuantityStepper,
} from '../../components/ui';

export default function ProductCard({ product, onOpenQuickView }) {
  const { addItem } = useCart();
  const { showToast } = useToast();
  const moq = Math.max(1, Number(product.moq) || 1);
  const [qty, setQty] = useState(moq);
  const [justAdded, setJustAdded] = useState(false);

  const mediaList = product.media?.length ? product.media : [];
  const firstMedia = mediaList[0] || { type: 'image', url: BRAND.fallbackProductImageUrl };
  const hasVideo = mediaList.some((m) => m.type === 'video');

  const handleAdd = (event) => {
    event.stopPropagation();
    addItem(product, qty);
    showToast({
      type: 'success',
      message: `Added ${formatBoxesLabel(qty)} of ${product.name} to cart`,
      durationMs: 2400,
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1100);
  };

  const handleSpotlightMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  return (
    <article
      onPointerMove={handleSpotlightMove}
      className="card-spotlight bg-pure-white border border-warm-oat-border rounded-lg overflow-hidden flex flex-col justify-between h-full transition-[transform,border-color,box-shadow] duration-200 hover:border-kraft-border hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(43,22,14,0.09)]"
    >
      <div>
        <button
          type="button"
          data-cursor="view"
          onClick={() => onOpenQuickView(product)}
          aria-label={`View details for ${product.name}`}
          className="relative block w-full bg-ivory-cream text-left group overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-orange"
        >
          {firstMedia.type === 'video' ? (
            <video
              src={firstMedia.url}
              muted
              loop
              autoPlay
              playsInline
              className="w-full aspect-[4/3] object-cover"
            />
          ) : (
            <OptimizedImage
              src={firstMedia.url}
              fallbackSrc={BRAND.fallbackProductImageUrl}
              alt={product.name}
              width={640}
              height={480}
              loading="lazy"
              decoding="async"
              className="w-full aspect-[4/3] object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          )}

          {hasVideo && (
            <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-espresso-brown/85 text-on-primary px-sm py-xs font-body text-label-sm">
              <Play className="w-3 h-3 fill-current" aria-hidden="true" />
              Video
            </span>
          )}

          {mediaList.length > 1 && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-xs bg-pure-white/95 border border-warm-oat-border rounded-full px-sm py-xs">
              {mediaList.slice(0, 5).map((_, idx) => (
                <span
                  key={idx}
                  className={`w-1.5 h-1.5 rounded-full ${
                    idx === 0 ? 'bg-espresso-brown' : 'bg-warm-oat-border'
                  }`}
                />
              ))}
            </div>
          )}
        </button>

        <div className="p-md sm:p-lg flex flex-col gap-sm">
          <div className="flex items-start justify-between gap-sm">
            <button
              type="button"
              onClick={() => onOpenQuickView(product)}
              className="text-left focus:outline-none focus-visible:underline"
            >
              <h3 className="font-headline text-title-lg text-espresso-brown hover:text-terracotta-hover transition-colors duration-state-change">
                {product.name}
              </h3>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-xs">
            <span className="font-body text-label-sm bg-terracotta-tint text-terracotta-hover px-sm py-0.5 rounded-full shrink-0 tabular-nums">
              {product.capacityMl}ml
            </span>
            {product.dietaryTags?.includes('Zero-Sugar') && (
              <span className="font-body text-label-sm bg-terracotta-tint text-terracotta-hover px-sm py-0.5 rounded-full shrink-0">
                Zero-Sugar
              </span>
            )}
          </div>

          <p className="font-body text-body-md text-espresso-brown tabular-nums">
            {formatPerCup(product.pricePerBox)}/cup | {formatInr(product.pricePerBox)}/box of {PRICING.cupsPerBox}
          </p>

          <span className="inline-flex items-center self-start rounded-full bg-ivory-cream border border-kraft-border/60 px-sm py-0.5 font-body text-label-sm font-semibold text-espresso-brown tabular-nums">
            MOQ: {formatBoxesLabel(moq)}
          </span>
        </div>
      </div>

      <footer className="px-md pb-md sm:px-lg sm:pb-lg pt-sm flex items-center gap-sm">
        <QuantityStepper
          value={qty}
          min={moq}
          onChange={setQty}
          itemName={product.name}
        />

        <button
          type="button"
          data-magnetic
          onClick={handleAdd}
          className={`${BUTTON_BASE} flex-1 transition-transform duration-150 ${
            justAdded
              ? 'bg-whatsapp-green text-on-primary px-lg py-sm'
              : BUTTON_VARIANTS.primary
          }`}
        >
          {justAdded ? (
            <>
              <Check className="w-4 h-4" aria-hidden="true" />
              Added
            </>
          ) : (
            'Add'
          )}
        </button>
      </footer>
    </article>
  );
}
