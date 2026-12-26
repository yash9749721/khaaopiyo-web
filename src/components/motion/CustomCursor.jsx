import { useEffect, useRef, useState } from 'react';

/**
 * Warm cursor ring follower + "View" pill on product photos + soft magnetic
 * pull on `[data-magnetic]` CTAs. Active strictly on fine-pointer desktop devices
 * (automatically hidden on phones/tablets) while keeping the real cursor clickable.
 */
export default function CustomCursor() {
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState('default'); // 'default' | 'view' | 'interactive'
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (min-width: 768px)'
    );
    const sync = () => setEnabled(finePointer.matches);
    sync();
    finePointer.addEventListener?.('change', sync);
    return () => finePointer.removeEventListener?.('change', sync);
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    const target = { x: -100, y: -100 };
    const current = { x: -100, y: -100 };
    let rafId = null;
    let activeMagneticEl = null;

    const resetMagnetic = () => {
      if (activeMagneticEl) {
        activeMagneticEl.style.transform = '';
        activeMagneticEl = null;
      }
    };

    const tick = () => {
      current.x += (target.x - current.x) * 0.2;
      current.y += (target.y - current.y) * 0.2;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const handleMove = (event) => {
      target.x = event.clientX;
      target.y = event.clientY;
      setVisible(true);

      const el = event.target instanceof Element ? event.target : null;
      if (!el) {
        resetMagnetic();
        setMode('default');
        return;
      }

      if (el.closest('[data-cursor="view"]')) {
        resetMagnetic();
        setMode('view');
        return;
      }

      const magnetic = el.closest('[data-magnetic]');
      if (magnetic instanceof HTMLElement) {
        const rect = magnetic.getBoundingClientRect();
        const dx = ((event.clientX - (rect.left + rect.width / 2)) / rect.width) * 10;
        const dy = ((event.clientY - (rect.top + rect.height / 2)) / rect.height) * 8;
        if (activeMagneticEl && activeMagneticEl !== magnetic) {
          activeMagneticEl.style.transform = '';
        }
        activeMagneticEl = magnetic;
        magnetic.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        setMode('interactive');
        return;
      }

      resetMagnetic();
      if (el.closest('a, button, summary, label, input, select, textarea')) {
        setMode('interactive');
      } else {
        setMode('default');
      }
    };

    const handleLeave = () => {
      setVisible(false);
      resetMagnetic();
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      resetMagnetic();
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isView = mode === 'view';
  const isInteractive = mode === 'interactive';

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[60] flex items-center justify-center rounded-full transition-[width,height,background-color,border-color,opacity] duration-200 ease-out ${
        visible ? 'opacity-100' : 'opacity-0'
      } ${
        isView
          ? 'h-16 w-16 bg-espresso-brown/92 text-on-primary border-2 border-espresso-brown shadow-md'
          : isInteractive
          ? 'h-11 w-11 border-2 border-terracotta-orange bg-terracotta-tint/30'
          : 'h-8 w-8 border-[1.5px] border-terracotta-orange/70 bg-terracotta-tint/10'
      }`}
    >
      {isView ? (
        <span className="font-body text-label-sm tracking-wide">View</span>
      ) : (
        <span className="h-1.5 w-1.5 rounded-full bg-terracotta-orange" />
      )}
    </div>
  );
}
