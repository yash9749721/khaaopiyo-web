/**
 * Accessible toggle switch pill matching KHAAOPIYO design tokens.
 * When `id` is paired with an external `<label htmlFor={id}>`, pass `externalLabel={true}`
 * so assistive tech never sees duplicate `<label>` elements for the same input.
 */
export default function ToggleSwitch({
  id,
  checked,
  onChange,
  ariaLabel,
  externalLabel = false,
  size = 'md',
}) {
  const trackClasses =
    size === 'sm'
      ? 'w-10 h-5 after:h-4 after:w-4 peer-checked:after:translate-x-5'
      : 'w-11 h-6 after:h-5 after:w-5 peer-checked:after:translate-x-5';

  const control = (
    <>
      <input
        id={id}
        type="checkbox"
        checked={Boolean(checked)}
        onChange={(e) => onChange(e.target.checked)}
        aria-label={externalLabel ? undefined : ariaLabel}
        className="sr-only peer"
      />
      <span
        onClick={externalLabel ? () => onChange(!checked) : undefined}
        className={`relative bg-warm-oat-border rounded-full peer peer-checked:bg-terracotta-orange transition-colors duration-state-change after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-pure-white after:rounded-full after:transition-transform after:duration-state-change ${trackClasses}`}
      />
    </>
  );

  if (externalLabel) {
    return (
      <span className="relative inline-flex items-center cursor-pointer shrink-0">
        {control}
      </span>
    );
  }

  return (
    <label className="relative inline-flex items-center cursor-pointer shrink-0">
      {control}
    </label>
  );
}
