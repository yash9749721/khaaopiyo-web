import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { buildGeneralInquiryMessage, buildWhatsAppUrl } from '../api';
import { BUTTON_BASE, BUTTON_VARIANTS, BrandLogo } from '../components/ui';

export default function NotFoundPage() {
  const whatsAppUrl = buildWhatsAppUrl(buildGeneralInquiryMessage());

  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Page Not Found — KHAAOPIYO ∞';
    const robots = document.querySelector('meta[name="robots"]');
    const prevRobots = robots?.getAttribute('content');
    robots?.setAttribute('content', 'noindex, nofollow');
    return () => {
      document.title = prevTitle;
      if (robots && prevRobots) robots.setAttribute('content', prevRobots);
    };
  }, []);

  return (
    <div className="min-h-screen bg-ivory-cream text-espresso-brown flex flex-col">
      <header className="w-full border-b border-warm-oat-border bg-ivory-cream">
        <div className="max-w-[1440px] mx-auto px-md sm:px-lg min-h-[68px] flex items-center justify-between">
          <Link to="/" className="group shrink-0">
            <BrandLogo size="sm" />
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-md sm:px-lg py-2xl">
        <div className="max-w-lg w-full bg-pure-white border border-warm-oat-border rounded-lg p-lg sm:p-2xl text-center flex flex-col items-center gap-md">
          <span className="font-body text-label-sm bg-terracotta-tint text-terracotta-hover px-md py-xs rounded-full">
            Error 404
          </span>

          <h1 className="font-headline text-display-lg-mobile sm:text-headline-lg text-espresso-brown text-balance">
            This cup isn&apos;t on the menu.
          </h1>

          <p className="font-body text-body-md text-cocoa-gray max-w-prose">
            The link you followed may be outdated or mistyped. Head back to the wholesale catalog or message us directly on WhatsApp.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-sm pt-xs w-full sm:w-auto">
            <Link
              to="/"
              className={`${BUTTON_BASE} ${BUTTON_VARIANTS.primaryLg} w-full sm:w-auto`}
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Storefront</span>
            </Link>

            {whatsAppUrl !== '#' && (
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${BUTTON_BASE} ${BUTTON_VARIANTS.secondaryLg} w-full sm:w-auto`}
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
