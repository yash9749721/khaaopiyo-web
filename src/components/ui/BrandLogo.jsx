import { BRAND } from '../../constants/catalog';
import OptimizedImage from './OptimizedImage';

const SIZE_CLASSES = {
  sm: { box: 'w-9 h-9', px: 36 },
  md: { box: 'w-11 h-11', px: 44 },
  lg: { box: 'w-20 h-20', px: 80 },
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
  const { box: imageSize, px: imgDim } = SIZE_CLASSES[size] || SIZE_CLASSES.md;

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
      <OptimizedImage
        src={BRAND.logoMarkUrl}
        alt={`${BRAND.name} logo`}
        width={imgDim}
        height={imgDim}
        loading="eager"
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
