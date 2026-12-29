import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { readStorageJson, writeStorageJson } from '../../utils/storage';
import { BUTTON_BASE, BUTTON_VARIANTS } from './buttonStyles';

export const CONSENT_STORAGE_KEY = 'khaaopiyo_consent_v1';
export const OPEN_CONSENT_EVENT = 'khaaopiyo:open-consent';

/**
 * Minimal, non-blocking privacy & storage consent banner shown to first-time visitors.
 * Re-openable anytime from the footer "Privacy & Cookies" button.
 */
export default function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const saved = readStorageJson(CONSENT_STORAGE_KEY, null);
    if (!saved || !saved.choice) {
      setVisible(true);
    }

    const handleReopen = () => setVisible(true);
    window.addEventListener(OPEN_CONSENT_EVENT, handleReopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, handleReopen);
  }, []);

  const handleChoice = (choice) => {
    writeStorageJson(CONSENT_STORAGE_KEY, {
      choice,
      updatedAt: new Date().toISOString(),
    });
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      role="region"
      aria-label="Privacy and storage consent"
      className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-md z-50 bg-pure-white border border-warm-oat-border rounded-lg p-md sm:p-lg shadow-[0_12px_32px_rgba(43,22,14,0.12)] flex flex-col gap-sm"
    >
      <div className="flex items-start gap-sm">
        <ShieldCheck
          className="w-5 h-5 text-terracotta-orange shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <div className="flex flex-col gap-1">
          <p className="font-body text-label-lg text-espresso-brown">
            Privacy &amp; Essential Storage
          </p>
          <p className="font-body text-label-sm text-cocoa-gray leading-relaxed">
            We use only essential browser storage to save your Bulk Cart and load the catalog faster—no advertising cookies. Read our{' '}
            <Link to="/privacy" className="underline text-espresso-brown hover:text-terracotta-hover">
              Privacy Policy
            </Link>{' '}
            and{' '}
            <Link to="/cookies" className="underline text-espresso-brown hover:text-terracotta-hover">
              Cookie Policy
            </Link>.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-end gap-xs pt-xs">
        <button
          type="button"
          onClick={() => handleChoice('essential')}
          className={`${BUTTON_BASE} ${BUTTON_VARIANTS.secondary} h-9 px-md text-label-sm`}
        >
          Essential Only
        </button>
        <button
          type="button"
          onClick={() => handleChoice('accepted')}
          className={`${BUTTON_BASE} ${BUTTON_VARIANTS.primary} h-9 px-md text-label-sm`}
        >
          Accept
        </button>
      </div>
    </aside>
  );
}
