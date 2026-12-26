import { useEffect, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { BUTTON_VARIANTS } from './buttonStyles';

const BUTTON_SIZE_CLASSES = {
  sm: 'w-7 h-7',
  md: 'w-8 h-8',
  lg: 'w-9 h-9',
};

const INPUT_HEIGHT_CLASSES = {
  sm: 'h-7',
  md: 'h-8',
  lg: 'h-9',
};

const ICON_SIZE_CLASSES = {
  sm: 'w-3.5 h-3.5',
  md: 'w-4 h-4',
  lg: 'w-[18px] h-[18px]',
};

/**
 * MOQ-enforced wholesale box quantity stepper with direct numeric input
 * for ordering large quantities without repeated clicks.
 */
export default function QuantityStepper({
  value,
  min = 1,
  onChange,
  itemName = 'item',
  size = 'md',
  className = '',
}) {
  const safeMin = Math.max(1, Number(min) || 1);
  const safeValue = Math.max(safeMin, Number(value) || safeMin);
  const [draft, setDraft] = useState(String(safeValue));

  useEffect(() => {
    setDraft(String(safeValue));
  }, [safeValue]);

  const btnSize = BUTTON_SIZE_CLASSES[size] || BUTTON_SIZE_CLASSES.md;
  const inputHeight = INPUT_HEIGHT_CLASSES[size] || INPUT_HEIGHT_CLASSES.md;
  const iconSize = ICON_SIZE_CLASSES[size] || ICON_SIZE_CLASSES.md;

  const commitDraft = () => {
    const parsed = Math.floor(Number(draft));
    if (!Number.isFinite(parsed) || parsed < safeMin) {
      setDraft(String(safeMin));
      onChange(safeMin);
    } else {
      setDraft(String(parsed));
      onChange(parsed);
    }
  };

  return (
    <div
      className={`inline-flex items-center border border-warm-oat-border rounded-full px-xs py-xs gap-0.5 bg-ivory-cream/70 shrink-0 ${className}`}
    >
      <button
        type="button"
        aria-label={`Decrease box quantity for ${itemName}`}
        disabled={safeValue <= safeMin}
        onClick={() => onChange(Math.max(safeMin, safeValue - 1))}
        className={`${btnSize} rounded-full ${BUTTON_VARIANTS.ghost} flex items-center justify-center transition-colors duration-state-change disabled:opacity-30 disabled:text-cocoa-gray disabled:hover:bg-transparent disabled:cursor-not-allowed`}
      >
        <Minus className={iconSize} aria-hidden="true" />
      </button>

      <input
        type="number"
        inputMode="numeric"
        min={safeMin}
        step={1}
        value={draft}
        aria-label={`Box quantity for ${itemName}`}
        onChange={(e) => {
          const raw = e.target.value;
          setDraft(raw);
          const next = Math.floor(Number(raw));
          if (raw !== '' && Number.isFinite(next) && next >= safeMin) {
            onChange(next);
          }
        }}
        onBlur={commitDraft}
        onKeyDown={(e) => {
          if (e.key === 'Enter') e.currentTarget.blur();
        }}
        className={`w-11 ${inputHeight} border-0 bg-transparent p-0 text-center font-body text-label-lg leading-none text-espresso-brown tabular-nums focus:ring-0 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none`}
      />

      <button
        type="button"
        aria-label={`Increase box quantity for ${itemName}`}
        onClick={() => onChange(safeValue + 1)}
        className={`${btnSize} rounded-full ${BUTTON_VARIANTS.ghost} flex items-center justify-center transition-colors duration-state-change`}
      >
        <Plus className={iconSize} aria-hidden="true" />
      </button>
    </div>
  );
}
