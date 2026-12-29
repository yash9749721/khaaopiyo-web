import { Link } from 'react-router-dom';
import { REQUIRED_ENV_KEYS } from '../../config/env';
import { BrandLogo } from '../../components/ui';

export default function AdminSetupCard() {
  return (
    <div className="min-h-screen relative isolate overflow-x-clip bg-ivory-cream text-espresso-brown flex items-center justify-center p-lg">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-24 left-12 w-[380px] sm:w-[480px] h-[380px] sm:h-[480px] rounded-full bg-terracotta-orange/15 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[320px] sm:w-[420px] h-[320px] sm:h-[420px] rounded-full bg-kraft-paper/60 blur-3xl" />
      </div>

      <div className="max-w-lg w-full bg-pure-white/80 backdrop-blur-2xl border border-pure-white ring-1 ring-warm-oat-border rounded-xl p-xl shadow-[0_16px_48px_rgba(43,22,14,0.08)] flex flex-col gap-md">
        <BrandLogo label="KHAAOPIYO Admin Setup" size="sm" />
        <p className="font-body text-body-md text-cocoa-gray">
          Firebase credentials are not configured yet. Add the required variables to{' '}
          <code className="bg-ivory-cream px-1.5 py-0.5 rounded border border-warm-oat-border">
            .env.local
          </code>{' '}
          (locally) or in <strong>Vercel → Project Settings → Environment Variables</strong>, then restart or redeploy.
        </p>
        <ul className="font-body text-label-sm text-cocoa-gray bg-ivory-cream border border-warm-oat-border rounded-md p-md space-y-1">
          {REQUIRED_ENV_KEYS.map((key) => (
            <li key={key}>• {key}</li>
          ))}
        </ul>
        <div className="pt-xs">
          <Link
            to="/"
            className="inline-flex items-center gap-xs rounded-full bg-terracotta-orange hover:bg-terracotta-hover text-on-primary px-lg py-sm font-body text-label-lg transition-colors duration-state-change"
          >
            Back to Storefront
          </Link>
        </div>
      </div>
    </div>
  );
}
