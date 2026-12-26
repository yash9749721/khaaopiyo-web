import { PRODUCT_LINES } from '../../constants/catalog';
import {
  AlertBanner,
  BUTTON_BASE,
  BUTTON_VARIANTS,
  EmptyState,
} from '../../components/ui';
import ProductCard from './ProductCard';

export default function CatalogSection({
  products,
  loading,
  error,
  activeCategory,
  onSelectCategory,
  onOpenQuickView,
}) {
  return (
    <section id="menu" className="max-w-[1440px] w-full mx-auto px-md sm:px-lg pb-2xl sm:pb-3xl">
      <div className="flex flex-col items-start gap-md mb-lg sm:mb-xl">
        <div className="flex flex-col gap-xs">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-espresso-brown">
            Wholesale Cup Catalog
          </h2>
          <p className="font-body text-body-md text-cocoa-gray max-w-prose">
            Packed in food-grade 100-cup master cartons. GST invoice provided on all B2B orders.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Product line filter"
          className="flex flex-wrap items-center gap-xs sm:gap-sm w-full sm:w-auto"
        >
          {PRODUCT_LINES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(cat.id)}
                className={`${BUTTON_BASE} px-md sm:px-lg ${
                  active ? BUTTON_VARIANTS.tabActive : BUTTON_VARIANTS.tabInactive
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-md sm:gap-lg items-stretch">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOpenQuickView={onOpenQuickView}
            />
          ))}
        </div>
      )}
    </section>
  );
}
