import { Link } from 'react-router-dom';
import { BrandLogo, OPEN_CONSENT_EVENT } from '../../components/ui';

export default function StorefrontFooter() {
  const reopenConsent = () => {
    window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
  };

  return (
    <footer className="border-t border-warm-oat-border/80 bg-pure-white/75 backdrop-blur-xl">
      <div className="max-w-[1440px] w-full mx-auto px-md sm:px-lg pt-lg sm:pt-xl pb-24 flex flex-col gap-md">
        <div className="flex flex-col md:flex-row items-center justify-between gap-md text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-md">
            <BrandLogo size="sm" />
            <span className="font-body text-body-md text-cocoa-gray">
              Baked in Bhiwani • Serving Haryana &amp; Delhi NCR
            </span>
          </div>
          <p className="font-body text-label-sm text-cocoa-gray">
            100% Eggless • Zero Plastic Waste • B2B Wholesale Only
          </p>
        </div>

        <div className="border-t border-warm-oat-border pt-md flex flex-wrap items-center justify-center md:justify-between gap-sm font-body text-label-sm text-cocoa-gray">
          <span>© {new Date().getFullYear()} KHAAOPIYO. All rights reserved.</span>
          <nav aria-label="Legal navigation" className="flex flex-wrap items-center justify-center gap-md">
            <Link to="/privacy" className="hover:text-espresso-brown transition-colors duration-state-change">
              Privacy Policy
            </Link>
            <Link to="/cookies" className="hover:text-espresso-brown transition-colors duration-state-change">
              Cookie Policy
            </Link>
            <button
              type="button"
              onClick={reopenConsent}
              className="hover:text-espresso-brown transition-colors duration-state-change"
            >
              Privacy &amp; Cookies
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
}
