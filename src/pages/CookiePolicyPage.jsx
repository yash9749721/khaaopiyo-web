import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { BrandLogo } from '../components/ui';

const STORAGE_ENTRIES = [
  {
    key: 'khaaopiyo_bulk_cart_v1',
    type: 'Essential (localStorage)',
    purpose: 'Remembers items, box quantities, custom sleeve text, and delivery city in your Bulk Cart between visits.',
    duration: 'Until cleared',
  },
  {
    key: 'khaaopiyo_catalog_cache_v1',
    type: 'Performance (localStorage)',
    purpose: 'Temporarily caches public product catalog entries for faster repeat page loads while syncing live with Firestore.',
    duration: '5 minutes (auto-refreshed)',
  },
  {
    key: 'khaaopiyo_consent_v1',
    type: 'Essential (localStorage)',
    purpose: 'Saves your Privacy & Storage consent preference so the banner does not reappear unnecessarily.',
    duration: 'Until cleared or updated',
  },
  {
    key: 'Firebase Auth / IndexedDB',
    type: 'Essential (Admin only)',
    purpose: 'Used strictly on the private /admin route to keep authenticated administrators signed in.',
    duration: 'Session / Sign Out',
  },
];

export default function CookiePolicyPage() {
  useEffect(() => {
    document.title = 'Cookie & Storage Policy — KHAAOPIYO ∞';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-ivory-cream text-espresso-brown flex flex-col">
      <header className="sticky top-0 z-30 border-b border-warm-oat-border bg-ivory-cream/95 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-md sm:px-lg min-h-[68px] flex items-center justify-between gap-md">
          <Link to="/" className="group shrink-0">
            <BrandLogo size="sm" />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-xs font-body text-label-lg text-cocoa-gray hover:text-espresso-brown"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-md sm:px-lg py-xl sm:py-2xl">
        <article className="bg-pure-white border border-warm-oat-border rounded-lg p-lg sm:p-2xl flex flex-col gap-lg">
          <header className="border-b border-warm-oat-border pb-md flex flex-col gap-xs">
            <span className="font-body text-label-sm text-terracotta-hover">
              Legal • Last updated: December 29, 2026
            </span>
            <h1 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-espresso-brown">
              Cookie &amp; Local Storage Policy
            </h1>
            <p className="font-body text-body-md text-cocoa-gray">
              KHAAOPIYO uses <strong>zero advertising or cross-site tracking cookies</strong>. We only use essential browser storage so your Bulk Cart, product catalog speed, and privacy preferences work smoothly.
            </p>
          </header>

          <section className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-warm-oat-border font-body text-label-sm text-espresso-brown">
                  <th className="py-sm pr-md">Storage Key</th>
                  <th className="py-sm pr-md">Category</th>
                  <th className="py-sm pr-md">Purpose</th>
                  <th className="py-sm">Retention</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-warm-oat-border font-body text-body-md text-cocoa-gray">
                {STORAGE_ENTRIES.map((entry) => (
                  <tr key={entry.key}>
                    <td className="py-sm pr-md font-mono text-[13px] text-espresso-brown whitespace-nowrap">
                      {entry.key}
                    </td>
                    <td className="py-sm pr-md whitespace-nowrap">{entry.type}</td>
                    <td className="py-sm pr-md">{entry.purpose}</td>
                    <td className="py-sm whitespace-nowrap">{entry.duration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className="flex flex-col gap-xs">
            <h2 className="font-headline text-title-lg text-espresso-brown">
              Managing Your Preferences
            </h2>
            <p className="font-body text-body-md text-cocoa-gray leading-relaxed">
              You can clear your cart and stored preferences anytime via your browser&apos;s site data settings or click <strong>Privacy &amp; Cookies</strong> in the website footer to reopen the consent prompt. Read our full{' '}
              <Link to="/privacy" className="underline text-espresso-brown hover:text-terracotta-hover">
                Privacy Policy
              </Link>{' '}
              for more details.
            </p>
          </section>
        </article>
      </main>
    </div>
  );
}
