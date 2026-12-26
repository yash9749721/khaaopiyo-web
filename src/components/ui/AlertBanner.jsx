import { AlertCircle, CheckCircle2, Info } from 'lucide-react';

const VARIANT_STYLES = {
  error: 'bg-terracotta-tint border-terracotta-orange/40 text-espresso-brown',
  success: 'bg-ivory-cream border-whatsapp-green/40 text-espresso-brown',
  info: 'bg-ivory-cream border-warm-oat-border text-espresso-brown',
};

const VARIANT_ICONS = {
  error: AlertCircle,
  success: CheckCircle2,
  info: Info,
};

/**
 * Reusable inline status/error alert banner.
 */
export default function AlertBanner({
  variant = 'error',
  message,
  className = '',
}) {
  if (!message) return null;
  const Icon = VARIANT_ICONS[variant] || AlertCircle;
  const styles = VARIANT_STYLES[variant] || VARIANT_STYLES.error;

  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={`flex items-start gap-sm rounded-md border p-sm font-body text-label-sm ${styles} ${className}`}
    >
      <Icon
        className={`w-4 h-4 shrink-0 mt-0.5 ${
          variant === 'success' ? 'text-whatsapp-green' : 'text-terracotta-hover'
        }`}
        aria-hidden="true"
      />
      <span>{message}</span>
    </div>
  );
}
