import { useCallback, useEffect, useRef, useState } from 'react';
import { PRODUCT_LINES } from '../../constants/catalog';
import { AlertBanner, CatalogSkeleton, EmptyState } from '../../components/ui';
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
        left: tabRect.left - listRect.left + listEl.scrollLeft,
        width: tabRect.width,
        top: tabRect.top - listRect.top + listEl.scrollTop,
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
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-md mb-lg sm:mb-xl">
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
          className="relative inline-flex flex-nowrap items-center gap-xs sm:gap-sm p-1 rounded-full bg-pure-white/75 backdrop-blur-md border border-warm-oat-border shadow-sm shadow-espresso-brown/5 max-w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
                className={`relative z-10 inline-flex items-center justify-center shrink-0 whitespace-nowrap rounded-full h-9 px-3 sm:px-lg font-body text-[12.5px] sm:text-label-lg font-semibold leading-none transition-colors duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-orange ${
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
        <CatalogSkeleton count={6} />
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
