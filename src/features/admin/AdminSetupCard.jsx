import { Link } from 'react-router-dom';
import { REQUIRED_ENV_KEYS } from '../../config/env';
import { BrandLogo } from '../../components/ui';

export default function AdminSetupCard() {
  return (
    <div className="min-h-screen bg-ivory-cream text-espresso-brown flex items-center justify-center p-lg">
      <div className="max-w-lg w-full bg-pure-white border border-warm-oat-border rounded-lg p-xl flex flex-col gap-md">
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
