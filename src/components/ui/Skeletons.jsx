/**
 * Exact-shape loading skeletons for the product catalog and admin rows,
 * preventing layout shift while Firestore streams initial data.
 */

export function CatalogSkeleton({ count = 6 }) {
  return (
    <div
      role="status"
      aria-label="Loading cup catalog"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-md sm:gap-lg items-stretch"
    >
      {Array.from({ length: count }, (_, idx) => (
        <div
          key={idx}
          className="bg-pure-white/80 backdrop-blur-xl border border-pure-white ring-1 ring-warm-oat-border rounded-xl overflow-hidden flex flex-col justify-between h-full"
        >
          <div>
            <div className="aspect-[4/3] w-full skeleton-shimmer" />
            <div className="p-md sm:p-lg flex flex-col gap-sm">
              <div className="h-6 w-3/4 rounded-md skeleton-shimmer" />
              <div className="flex items-center gap-xs">
                <div className="h-5 w-14 rounded-full skeleton-shimmer" />
              </div>
              <div className="h-4 w-4/5 rounded skeleton-shimmer" />
              <div className="h-5 w-24 rounded-full skeleton-shimmer" />
            </div>
          </div>
          <div className="px-md pb-md sm:px-lg sm:pb-lg pt-sm flex items-center gap-sm">
            <div className="h-10 w-28 rounded-full skeleton-shimmer shrink-0" />
            <div className="h-10 flex-1 rounded-full skeleton-shimmer" />
          </div>
        </div>
      ))}
      <span className="sr-only">Loading products…</span>
    </div>
  );
}

export function AdminRowSkeleton({ count = 5 }) {
  return (
    <div role="status" aria-label="Loading inventory rows" className="flex flex-col gap-sm">
      {Array.from({ length: count }, (_, idx) => (
        <div
          key={idx}
          className="bg-pure-white/75 backdrop-blur-xl border border-pure-white ring-1 ring-warm-oat-border rounded-xl p-sm sm:p-md flex flex-wrap items-center justify-between gap-md"
        >
          <div className="flex items-center gap-md">
            <div className="w-5 h-5 rounded skeleton-shimmer" />
            <div className="w-14 h-14 rounded-md skeleton-shimmer" />
            <div className="flex flex-col gap-xs">
              <div className="h-5 w-40 rounded skeleton-shimmer" />
              <div className="flex gap-xs">
                <div className="h-5 w-16 rounded-full skeleton-shimmer" />
                <div className="h-5 w-12 rounded-full skeleton-shimmer" />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-md ml-auto">
            <div className="h-9 w-24 rounded-md skeleton-shimmer" />
            <div className="h-9 w-20 rounded-md skeleton-shimmer" />
            <div className="h-6 w-12 rounded-full skeleton-shimmer" />
          </div>
        </div>
      ))}
      <span className="sr-only">Loading inventory…</span>
    </div>
  );
}
