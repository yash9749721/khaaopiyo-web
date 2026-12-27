import { toWebpUrl } from '../../utils/formatters';

/**
 * Responsive `<picture>` wrapper that serves optimized local WebP files to modern
 * browsers while keeping `.jpg`/`.png` fallbacks intact for existing Firestore URLs.
 */
export default function OptimizedImage({
  src,
  alt,
  className = '',
  width,
  height,
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
  onError,
  fallbackSrc,
}) {
  const webpSrc = toWebpUrl(src);

  const handleError = (event) => {
    if (fallbackSrc && event.currentTarget.src !== new URL(fallbackSrc, window.location.origin).href) {
      event.currentTarget.onerror = null;
      event.currentTarget.src = fallbackSrc;
      const picture = event.currentTarget.parentElement;
      const source = picture?.querySelector('source[type="image/webp"]');
      const fbWebp = toWebpUrl(fallbackSrc);
      if (source && fbWebp) source.srcset = fbWebp;
    }
    if (onError) onError(event);
  };

  const imgProps = {
    src,
    alt,
    width,
    height,
    loading,
    decoding,
    className,
    onError: fallbackSrc || onError ? handleError : undefined,
    ...(fetchPriority ? { fetchpriority: fetchPriority } : {}),
  };

  if (!webpSrc) {
    return <img {...imgProps} />;
  }

  return (
    <picture className="contents">
      <source srcSet={webpSrc} type="image/webp" />
      <img {...imgProps} />
    </picture>
  );
}
