const SIZE_CLASSES = {
  xs: 'w-[10px] h-[6px]',
  sm: 'w-[14px] h-[8px]',
  md: 'w-[16px] h-[9px]',
  lg: 'w-[19px] h-[11px]',
};

/**
 * Minimal superscript terracotta infinity mark ("Superscript Whisper") tucked cleanly
 * at the top-right shoulder of the KHAAOPIYO wordmark.
 */
export default function InfinityMark({
  size = 'md',
  monochrome = false,
  className = '',
}) {
  const dims = SIZE_CLASSES[size] || SIZE_CLASSES.md;

  return (
    <svg
      viewBox="0 0 36 18"
      fill="none"
      aria-hidden="true"
      className={`${dims} shrink-0 inline-block ${className}`}
    >
      <path
        d="M9.5 14C5.5 14 2.5 11.7 2.5 9C2.5 6.3 5.5 4 9.5 4C14 4 17 9 18 9C19 9 22 4 26.5 4C30.5 4 33.5 6.3 33.5 9C33.5 11.7 30.5 14 26.5 14C22 14 19 9 18 9C17 9 14 14 9.5 14Z"
        stroke={monochrome ? 'currentColor' : '#C14521'}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
