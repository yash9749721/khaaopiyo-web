import { BRAND } from '../../constants/catalog';
import InfinityMark from './InfinityMark';
import OptimizedImage from './OptimizedImage';

const SIZE_CLASSES = {
  sm: { box: 'w-9 h-9', px: 36, mark: 'sm' },
  md: { box: 'w-11 h-11', px: 44, mark: 'md' },
  lg: { box: 'w-20 h-20', px: 80, mark: 'lg' },
};

/**
 * Reusable KHAAOPIYO brand emblem + wordmark + superscript infinity lockup.
 */
export default function BrandLogo({
  label = BRAND.name,
  subtitle = '',
  size = 'md',
  stacked = false,
  showInfinity = true,
  subtitleClassName = '',
  className = '',
}) {
  const { box: imageSize, px: imgDim, mark: markSize } =
    SIZE_CLASSES[size] || SIZE_CLASSES.md;

  // Keep the superscript infinity mark tucked at the top-right shoulder of KHAAOPIYO
  const hasBrandPrefix = label.startsWith(BRAND.name);
  const labelSuffix = hasBrandPrefix ? label.slice(BRAND.name.length) : '';

  const wordmark = (
    <span className="inline-flex items-baseline leading-tight">
      <span className="inline-flex items-start leading-tight">
        <span className="font-headline text-[19px] sm:text-headline-md text-espresso-brown tracking-tight leading-tight">
          {hasBrandPrefix ? BRAND.name : label}
        </span>
        {showInfinity && (
          <InfinityMark
            size={markSize}
            className="ml-0.5 mt-0.5 transition-transform duration-300 group-hover:scale-110"
          />
        )}
      </span>
      {labelSuffix && (
        <span className="ml-1.5 font-headline text-[19px] sm:text-headline-md text-espresso-brown tracking-tight leading-tight">
          {labelSuffix.trimStart()}
        </span>
      )}
    </span>
  );

  if (stacked) {
    return (
      <div className={`flex flex-col items-center text-center gap-xs ${className}`}>
        <OptimizedImage
          src={BRAND.logoMarkUrl}
          alt={`${BRAND.name} logo`}
          width={imgDim}
          height={imgDim}
          loading="eager"
          className={`${imageSize} object-contain`}
        />
        {wordmark}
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
      <OptimizedImage
        src={BRAND.logoMarkUrl}
        alt={`${BRAND.name} logo`}
        width={imgDim}
        height={imgDim}
        loading="eager"
        className={`${imageSize} object-contain shrink-0`}
      />
      <div className="flex flex-col justify-center leading-tight">
        {wordmark}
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
