/**
 * Reusable empty-state panel with optional icon and action button.
 */
export default function EmptyState({
  icon: Icon,
  title,
  description,
  action = null,
  className = '',
}) {
  return (
    <div
      className={`bg-pure-white border border-warm-oat-border rounded-lg p-xl text-center flex flex-col items-center gap-sm ${className}`}
    >
      {Icon && (
        <div className="w-11 h-11 rounded-full bg-ivory-cream border border-warm-oat-border flex items-center justify-center text-cocoa-gray">
          <Icon className="w-5 h-5" aria-hidden="true" />
        </div>
      )}
      {title && (
        <h2 className="font-headline text-title-lg text-espresso-brown">
          {title}
        </h2>
      )}
      {description && (
        <p className="font-body text-body-md text-cocoa-gray max-w-md">
          {description}
        </p>
      )}
      {action && <div className="pt-xs">{action}</div>}
    </div>
  );
}
