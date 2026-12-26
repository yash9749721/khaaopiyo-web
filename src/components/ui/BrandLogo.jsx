import { BRAND } from '../../constants/catalog';

const SIZE_CLASSES = {
  sm: 'w-9 h-9',
  md: 'w-11 h-11',
  lg: 'w-20 h-20',
};

/**
 * Reusable KHAAOPIYO brand emblem + wordmark lockup.
 */
export default function BrandLogo({
  label = BRAND.name,
  subtitle = '',
  size = 'md',
  stacked = false,
  subtitleClassName = '',
  className = '',
}) {
  const imageSize = SIZE_CLASSES[size] || SIZE_CLASSES.md;

  if (stacked) {
    return (
      <div className={`flex flex-col items-center text-center gap-xs ${className}`}>
        <img
          src={BRAND.logoMarkUrl}
          alt={`${BRAND.name} logo`}
          className={`${imageSize} object-contain`}
        />
        <span className="font-headline text-headline-md text-espresso-brown tracking-tight">
          {label}
        </span>
        {subtitle && (
          <span className={`font-body text-label-sm text-cocoa-gray ${subtitleClassName}`}>
            {subtitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-sm shrink-0 ${className}`}>
      <img
        src={BRAND.logoMarkUrl}
        alt={`${BRAND.name} logo`}
        className={`${imageSize} object-contain shrink-0`}
      />
      <div className="flex flex-col justify-center leading-tight">
        <span className="font-headline text-[20px] sm:text-headline-md text-espresso-brown tracking-tight leading-tight">
          {label}
        </span>
        {subtitle && (
          <span
            className={`font-body text-label-sm font-medium text-cocoa-gray ${subtitleClassName}`}
          >
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
}
