import { useState } from 'react';
import { Minus, Plus, Check, Play } from 'lucide-react';
import { formatINR, formatPerCup, CUPS_PER_BOX } from '../data/constants';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product, onOpenQuickView }) {
  const { addItem } = useCart();
  const moq = Math.max(1, Number(product.moq) || 1);
  const [qty, setQty] = useState(moq);
  const [justAdded, setJustAdded] = useState(false);

  const mediaList = product.media?.length ? product.media : [];
  const firstMedia = mediaList[0] || { type: 'image', url: '/images/cup-shahi-kesar.jpg' };
  const hasVideo = mediaList.some((m) => m.type === 'video');

  const handleAdd = (e) => {
    e.stopPropagation();
    addItem(product, qty);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <article className="bg-pure-white border border-warm-oat-border rounded-lg overflow-hidden flex flex-col justify-between h-full transition-colors duration-state-change hover:border-kraft-border">
      <div>
        {/* Clickable media area opens Quick-View Modal */}
        <button
          type="button"
          onClick={() => onOpenQuickView(product)}
          aria-label={`View details for ${product.name}`}
          className="relative block w-full bg-ivory-cream text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-orange"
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
            <img
              src={firstMedia.url}
              alt={product.name}
              loading="lazy"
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

        {/* Product info */}
        <div className="p-lg flex flex-col gap-sm">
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
            <span className="font-body text-label-sm bg-terracotta-tint text-terracotta-hover px-sm py-xs rounded-full shrink-0 tabular-nums">
              {product.capacityMl}ml
            </span>
          </div>

          <p className="font-body text-body-md text-espresso-brown tabular-nums">
            {formatPerCup(product.pricePerBox)}/cup | {formatINR(product.pricePerBox)}/box of {CUPS_PER_BOX}
          </p>

          <div className="flex flex-wrap items-center gap-xs">
            <span className="font-body text-label-sm text-cocoa-gray">
              Min. {moq} {moq === 1 ? 'box' : 'boxes'}
            </span>
            {product.dietaryTags?.includes('Zero-Sugar') && (
              <span className="font-body text-label-sm bg-ivory-cream border border-warm-oat-border text-espresso-brown px-sm py-0.5 rounded-full">
                Zero-Sugar
              </span>
            )}
          </div>
        </div>
      </div>

      {/* MOQ-enforced stepper + Add button */}
      <footer className="px-lg pb-lg pt-sm flex items-center justify-between gap-md">
        <div className="inline-flex items-center border border-warm-oat-border rounded-full px-xs py-xs gap-sm bg-ivory-cream/60">
          <button
            type="button"
            aria-label={`Decrease box quantity for ${product.name}`}
            disabled={qty <= moq}
            onClick={() => setQty((cur) => Math.max(moq, cur - 1))}
            className="w-8 h-8 rounded-full hover:bg-ivory-cream text-espresso-brown flex items-center justify-center transition-colors duration-state-change disabled:opacity-35 disabled:cursor-not-allowed"
          >
            <Minus className="w-4 h-4" aria-hidden="true" />
          </button>
          <span className="font-body text-label-lg text-espresso-brown tabular-nums min-w-[20px] text-center">
            {qty}
          </span>
          <button
            type="button"
            aria-label={`Increase box quantity for ${product.name}`}
            onClick={() => setQty((cur) => cur + 1)}
            className="w-8 h-8 rounded-full hover:bg-ivory-cream text-espresso-brown flex items-center justify-center transition-colors duration-state-change"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className={`inline-flex items-center justify-center gap-1.5 rounded-full px-lg py-sm font-body text-label-lg transition-colors duration-state-change ${
            justAdded
              ? 'bg-whatsapp-green text-on-primary'
              : 'bg-terracotta-orange hover:bg-terracotta-hover text-on-primary'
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
