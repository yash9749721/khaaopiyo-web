import { useCallback, useEffect, useRef, useState } from 'react';
import { PRODUCT_LINES } from '../../constants/catalog';
import { AlertBanner, EmptyState } from '../../components/ui';
import { Reveal } from '../../components/motion';
import ProductCard from './ProductCard';

export default function CatalogSection({
  products,
  loading,
  error,
  activeCategory,
  onSelectCategory,
  onOpenQuickView,
}) {
  const tabListRef = useRef(null);
  const tabRefs = useRef({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0, top: 0, height: 0, ready: false });

  // Measure inside requestAnimationFrame to avoid synchronous forced reflow on mount
  const scheduleMeasure = useCallback(() => {
    window.requestAnimationFrame(() => {
      const activeEl = tabRefs.current[activeCategory];
      const listEl = tabListRef.current;
      if (!activeEl || !listEl) return;
      const listRect = listEl.getBoundingClientRect();
      const tabRect = activeEl.getBoundingClientRect();
      setIndicator({
        left: tabRect.left - listRect.left,
        width: tabRect.width,
        top: tabRect.top - listRect.top,
        height: tabRect.height,
        ready: true,
      });
    });
  }, [activeCategory]);

  useEffect(() => {
    scheduleMeasure();
    const listEl = tabListRef.current;
    if (!listEl || typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', scheduleMeasure, { passive: true });
      return () => window.removeEventListener('resize', scheduleMeasure);
    }
    const observer = new ResizeObserver(scheduleMeasure);
    observer.observe(listEl);
    return () => observer.disconnect();
  }, [scheduleMeasure]);

  useEffect(() => {
    if (!document.fonts?.ready) return undefined;
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled) scheduleMeasure();
    });
    return () => {
      cancelled = true;
    };
  }, [scheduleMeasure]);

  return (
    <section
      id="menu"
      className="scroll-mt-20 max-w-[1440px] w-full mx-auto px-md sm:px-lg pb-2xl sm:pb-3xl"
    >
      <div className="flex flex-col items-start gap-md mb-lg sm:mb-xl">
        <div className="flex flex-col gap-xs">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-espresso-brown">
            Wholesale Cup Catalog
          </h2>
          <p className="font-body text-body-md text-cocoa-gray max-w-prose">
            Packed in food-grade 100-cup master cartons. GST invoice provided on all B2B orders.
          </p>
        </div>

        {/* Category Filter Tabs with Sliding Espresso Pill Indicator */}
        <div
          ref={tabListRef}
          role="tablist"
          aria-label="Product line filter"
          className="relative inline-flex flex-wrap items-center gap-xs sm:gap-sm p-1 rounded-full bg-pure-white border border-warm-oat-border max-w-full"
        >
          {indicator.ready && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute rounded-full bg-espresso-brown transition-[transform,width,height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                width: `${indicator.width}px`,
                height: `${indicator.height}px`,
                transform: `translate3d(${indicator.left}px, ${indicator.top}px, 0)`,
                top: 0,
                left: 0,
              }}
            />
          )}

          {PRODUCT_LINES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                ref={(el) => {
                  tabRefs.current[cat.id] = el;
                }}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(cat.id)}
                className={`relative z-10 inline-flex items-center justify-center rounded-full h-9 px-md sm:px-lg font-body text-label-lg leading-none transition-colors duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-orange ${
                  active
                    ? indicator.ready
                      ? 'text-on-primary'
                      : 'bg-espresso-brown text-on-primary'
                    : 'text-espresso-brown hover:text-terracotta-hover'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="bg-pure-white border border-warm-oat-border rounded-lg overflow-hidden animate-pulse"
            >
              <div className="aspect-[4/3] bg-warm-oat-border/50" />
              <div className="p-lg flex flex-col gap-sm">
                <div className="h-6 w-2/3 bg-warm-oat-border/70 rounded" />
                <div className="h-4 w-1/2 bg-warm-oat-border/60 rounded" />
                <div className="h-4 w-1/3 bg-warm-oat-border/50 rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <AlertBanner variant="error" message={error} className="p-md" />
      ) : products.length === 0 ? (
        <EmptyState
          title="No products in this line yet"
          description="Check another category or add products from the Admin Dashboard."
        />
      ) : (
        <div
          key={activeCategory}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-md sm:gap-lg items-stretch"
        >
          {products.map((product, index) => (
            <Reveal
              key={product.id}
              delayMs={Math.min((index % 4) * 55, 165)}
              className="h-full catalog-card-swap"
            >
              <ProductCard
                product={product}
                onOpenQuickView={onOpenQuickView}
              />
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
