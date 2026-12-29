import { useEffect, useState } from 'react';
import { GripVertical, Image as ImageIcon, Trash2 } from 'lucide-react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { BRAND, CATEGORY_SHORT_LABELS } from '../../constants/catalog';
import { formatMediaSummary } from '../../utils';
import { ToggleSwitch } from '../../components/ui';

export default function AdminProductRow({
  product,
  isSelected,
  dragDisabled,
  onEdit,
  onRequestDelete,
  onQuickUpdate,
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: product.id, disabled: dragDisabled });

  const [priceDraft, setPriceDraft] = useState(String(product.pricePerBox));
  const [moqDraft, setMoqDraft] = useState(String(product.moq));

  useEffect(() => setPriceDraft(String(product.pricePerBox)), [product.pricePerBox]);
  useEffect(() => setMoqDraft(String(product.moq)), [product.moq]);

  const style = { transform: CSS.Transform.toString(transform), transition };
  const coverMedia = product.media?.[0];

  const commitPrice = () => {
    const num = Number(priceDraft);
    if (Number.isFinite(num) && num >= 0 && num !== product.pricePerBox) {
      onQuickUpdate(product.id, { pricePerBox: num });
    } else {
      setPriceDraft(String(product.pricePerBox));
    }
  };

  const commitMoq = () => {
    const num = Math.max(1, Math.round(Number(moqDraft) || 1));
    if (num !== product.moq) {
      onQuickUpdate(product.id, { moq: num });
    } else {
      setMoqDraft(String(product.moq));
    }
  };

  return (
    <article
      ref={setNodeRef}
      style={style}
      className={`backdrop-blur-xl rounded-xl p-sm sm:p-md flex flex-wrap items-center justify-between gap-sm sm:gap-md transition-[opacity,box-shadow,border-color] duration-state-change ${
        isSelected
          ? 'bg-pure-white/85 border border-terracotta-orange shadow-md shadow-terracotta-orange/10'
          : 'bg-pure-white/75 border border-pure-white ring-1 ring-warm-oat-border shadow-sm'
      } ${!product.inStock ? 'opacity-75' : ''} ${
        isDragging ? 'opacity-60 z-20 relative' : ''
      }`}
    >
      <div className="flex items-center gap-md min-w-0">
        <button
          type="button"
          disabled={dragDisabled}
          aria-label={`Drag ${product.name} to reorder`}
          title={dragDisabled ? 'Switch to All Items to reorder' : 'Drag to reorder'}
          {...attributes}
          {...listeners}
          className={`touch-none shrink-0 text-cocoa-gray hover:text-espresso-brown ${
            dragDisabled
              ? 'opacity-30 cursor-not-allowed'
              : 'cursor-grab active:cursor-grabbing'
          }`}
        >
          <GripVertical className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="flex flex-col items-center gap-xs shrink-0">
          {coverMedia?.type === 'video' ? (
            <video
              src={coverMedia.url}
              muted
              playsInline
              preload="metadata"
              className="w-14 h-14 rounded-lg object-cover border border-warm-oat-border"
            />
          ) : (
            <img
              src={coverMedia?.url || BRAND.fallbackProductImageUrl}
              alt={product.name}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = BRAND.fallbackProductImageUrl;
              }}
              className="w-14 h-14 rounded-lg object-cover border border-warm-oat-border bg-ivory-cream"
            />
          )}
          <span className="font-body text-label-sm text-cocoa-gray whitespace-nowrap">
            {formatMediaSummary(product.media)}
          </span>
        </div>

        <div className="flex flex-col gap-xs min-w-0">
          <h2 className="font-headline text-title-md text-espresso-brown">
            {product.name}
          </h2>
          <div className="flex flex-wrap items-center gap-xs">
            <span
              className={`font-body text-label-sm px-sm py-0.5 rounded-full ${
                product.category === 'desi'
                  ? 'bg-terracotta-tint text-terracotta-hover'
                  : 'bg-ivory-cream border border-warm-oat-border text-espresso-brown'
              }`}
            >
              {CATEGORY_SHORT_LABELS[product.category] || CATEGORY_SHORT_LABELS.desi}
            </span>
            <span className="font-body text-label-sm bg-ivory-cream border border-warm-oat-border text-espresso-brown px-sm py-0.5 rounded-full tabular-nums">
              {product.capacityMl}ml
            </span>
          </div>
        </div>
      </div>

      <div className="w-full sm:w-auto flex flex-wrap items-center justify-between sm:justify-start gap-sm sm:gap-md sm:ml-auto pt-xs sm:pt-0 border-t border-warm-oat-border sm:border-t-0">
        <label className="flex flex-col gap-xs">
          <span className="font-body text-label-sm text-cocoa-gray">Price/Box (₹)</span>
          <input
            type="number"
            min="0"
            step="10"
            value={priceDraft}
            onChange={(e) => setPriceDraft(e.target.value)}
            onBlur={commitPrice}
            onKeyDown={(e) => {
              if (e.key === 'Enter') e.currentTarget.blur();
            }}
            className="w-24 rounded-md bg-ivory-cream/90 border border-warm-oat-border px-sm py-xs text-body-md text-espresso-brown tabular-nums focus:border-terracotta-orange focus:ring-1 focus:ring-terracotta-orange"
          />
        </label>

        <label className="flex flex-col gap-xs">
          <span className="font-body text-label-sm text-cocoa-gray">MOQ (Boxes)</span>
          <input
            type="number"
            min="1"
            value={moqDraft}
            onChange={(e) => setMoqDraft(e.target.value)}
            onBlur={commitMoq}
            onKeyDown={(e) => {
              if (e.key === 'Enter') e.currentTarget.blur();
            }}
            className="w-20 rounded-md bg-ivory-cream/90 border border-warm-oat-border px-sm py-xs text-body-md text-espresso-brown tabular-nums focus:border-terracotta-orange focus:ring-1 focus:ring-terracotta-orange"
          />
        </label>

        <div className="flex flex-col items-center gap-xs">
          <span
            className={`font-body text-label-sm ${
              product.inStock ? 'text-espresso-brown' : 'text-cocoa-gray'
            }`}
          >
            {product.inStock ? 'In Stock' : 'Hidden'}
          </span>
          <ToggleSwitch
            size="sm"
            checked={product.inStock}
            onChange={(checked) => onQuickUpdate(product.id, { inStock: checked })}
            ariaLabel={`Toggle visibility for ${product.name}`}
          />
        </div>

        <div className="flex items-center gap-xs">
          <button
            type="button"
            aria-label={`Edit ${product.name}`}
            onClick={() => onEdit(product)}
            className="w-9 h-9 rounded-full bg-ivory-cream border border-warm-oat-border hover:border-espresso-brown text-espresso-brown flex items-center justify-center transition-colors duration-state-change"
          >
            <ImageIcon className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={`Delete ${product.name}`}
            onClick={() => onRequestDelete(product)}
            className="w-9 h-9 rounded-full bg-ivory-cream border border-warm-oat-border hover:border-espresso-brown text-cocoa-gray hover:text-espresso-brown flex items-center justify-center transition-colors duration-state-change"
          >
            <Trash2 className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
