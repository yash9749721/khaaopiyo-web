/**
 * Lightweight curved SVG steam wisps rising smoothly from hot chai cups.
 * Avoids heavy animated CSS `filter: blur()` by layering soft translucent strokes
 * so it stays buttery-smooth on both mobile and desktop GPUs.
 */
export default function SteamWisps({ className = '', tone = 'dark-bg' }) {
  const outerStroke =
    tone === 'light-bg'
      ? 'rgba(138, 112, 89, 0.2)'
      : 'rgba(255, 249, 240, 0.34)';
  const innerStroke =
    tone === 'light-bg'
      ? 'rgba(138, 112, 89, 0.42)'
      : 'rgba(255, 249, 240, 0.68)';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute z-20 flex items-end justify-center gap-1 sm:gap-2 ${className}`}
    >
      <svg
        viewBox="0 0 28 84"
        fill="none"
        className="steam-wisp steam-wisp-1 w-5 h-16 sm:w-7 sm:h-24 overflow-visible"
      >
        <path
          d="M14 82C6 66 22 52 13 36C6 22 18 12 14 2"
          stroke={outerStroke}
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M14 82C6 66 22 52 13 36C6 22 18 12 14 2"
          stroke={innerStroke}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>

      <svg
        viewBox="0 0 28 96"
        fill="none"
        className="steam-wisp steam-wisp-2 w-6 h-20 sm:w-8 sm:h-28 overflow-visible"
      >
        <path
          d="M14 94C22 76 6 60 15 42C22 26 8 14 14 2"
          stroke={outerStroke}
          strokeWidth="11"
          strokeLinecap="round"
        />
        <path
          d="M14 94C22 76 6 60 15 42C22 26 8 14 14 2"
          stroke={innerStroke}
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>

      <svg
        viewBox="0 0 28 80"
        fill="none"
        className="steam-wisp steam-wisp-3 w-5 h-16 sm:w-7 sm:h-22 overflow-visible"
      >
        <path
          d="M14 78C7 62 21 48 13 32C7 18 19 10 14 2"
          stroke={outerStroke}
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M14 78C7 62 21 48 13 32C7 18 19 10 14 2"
          stroke={innerStroke}
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
