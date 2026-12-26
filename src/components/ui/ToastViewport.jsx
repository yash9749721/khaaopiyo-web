import { X, CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { useToast } from '../../store/ToastContext';

const ICONS = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
};

/**
 * Floating viewport rendering transient status toasts from `ToastContext`.
 */
export default function ToastViewport() {
  const { toasts, dismissToast } = useToast();
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-16 right-4 sm:bottom-20 sm:right-6 z-50 flex flex-col gap-sm max-w-xs w-[calc(100%-2rem)] sm:w-[calc(100%-3rem)]"
    >
      {toasts.map((toast) => {
        const Icon = ICONS[toast.type] || Info;
        const borderClass =
          toast.type === 'error'
            ? 'border-terracotta-orange'
            : toast.type === 'success'
            ? 'border-whatsapp-green/50'
            : 'border-warm-oat-border';

        return (
          <div
            key={toast.id}
            role={toast.type === 'error' ? 'alert' : 'status'}
            className={`toast-enter bg-pure-white border ${borderClass} rounded-lg px-md py-sm flex items-center justify-between gap-sm text-espresso-brown shadow-[0_8px_24px_rgba(43,22,14,0.08)]`}
          >
            <div className="flex items-center gap-xs min-w-0">
              <Icon
                className={`w-4 h-4 shrink-0 ${
                  toast.type === 'success'
                    ? 'text-whatsapp-green'
                    : 'text-terracotta-hover'
                }`}
                aria-hidden="true"
              />
              <span className="font-body text-label-sm">{toast.message}</span>
            </div>
            <button
              type="button"
              aria-label="Dismiss notification"
              onClick={() => dismissToast(toast.id)}
              className="text-cocoa-gray hover:text-espresso-brown shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
