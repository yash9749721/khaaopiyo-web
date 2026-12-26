import { Loader2 } from 'lucide-react';

/**
 * Centered loading spinner used for auth gating and Firestore initial loads.
 */
export default function LoadingSpinner({ label = 'Loading…', fullScreen = false }) {
  const wrapperClass = fullScreen
    ? 'min-h-screen bg-ivory-cream flex flex-col items-center justify-center gap-sm'
    : 'flex flex-col items-center justify-center gap-sm py-2xl';

  return (
    <div className={wrapperClass} role="status" aria-live="polite">
      <Loader2
        className="w-6 h-6 text-terracotta-orange animate-spin"
        aria-hidden="true"
      />
      <span className="font-body text-label-sm text-cocoa-gray">{label}</span>
    </div>
  );
}
