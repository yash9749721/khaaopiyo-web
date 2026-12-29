import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useAuth } from '../../store/AuthContext';
import { AlertBanner, BrandLogo } from '../../components/ui';

export default function AdminLoginCard() {
  const { signIn, authError, isSigningIn, clearAuthError } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    await signIn(email, password);
  };

  return (
    <div className="min-h-screen relative isolate overflow-x-clip bg-ivory-cream text-espresso-brown flex flex-col items-center justify-center p-lg">
      {/* Warm Ambient Mesh */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-24 left-12 w-[380px] sm:w-[480px] h-[380px] sm:h-[480px] rounded-full bg-terracotta-orange/15 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[320px] sm:w-[420px] h-[320px] sm:h-[420px] rounded-full bg-kraft-paper/60 blur-3xl" />
      </div>

      <div className="max-w-md w-full bg-pure-white/80 backdrop-blur-2xl border border-pure-white ring-1 ring-warm-oat-border rounded-xl p-xl shadow-[0_16px_48px_rgba(43,22,14,0.08)] flex flex-col gap-lg">
        <div className="flex flex-col items-center text-center gap-xs">
          <BrandLogo
            size="lg"
            stacked
            subtitle="Private Admin Dashboard"
            subtitleClassName="text-terracotta-hover"
          />
          <p className="font-body text-body-md text-cocoa-gray mt-xs">
            Sign in with your Firebase Email/Password account to manage cups, pricing, and catalog order.
          </p>
        </div>

        <AlertBanner variant="error" message={authError} />

        <form onSubmit={handleSubmit} className="flex flex-col gap-md">
          <label className="flex flex-col gap-xs">
            <span className="font-body text-label-lg text-espresso-brown">Email</span>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (authError) clearAuthError();
              }}
              placeholder="admin@khaaopiyo.in"
              className="w-full rounded-md bg-ivory-cream border border-warm-oat-border px-md py-sm text-body-md text-espresso-brown focus:border-terracotta-orange focus:ring-1 focus:ring-terracotta-orange"
            />
          </label>

          <label className="flex flex-col gap-xs">
            <span className="font-body text-label-lg text-espresso-brown">Password</span>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (authError) clearAuthError();
              }}
              placeholder="••••••••"
              className="w-full rounded-md bg-ivory-cream border border-warm-oat-border px-md py-sm text-body-md text-espresso-brown focus:border-terracotta-orange focus:ring-1 focus:ring-terracotta-orange"
            />
          </label>

          <button
            type="submit"
            disabled={isSigningIn}
            className="mt-xs w-full inline-flex items-center justify-center gap-xs rounded-full bg-terracotta-orange hover:bg-terracotta-hover text-on-primary px-lg py-md shadow-md shadow-terracotta-orange/20 font-body text-label-lg transition-colors duration-state-change disabled:opacity-60"
          >
            {isSigningIn && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
            <span>{isSigningIn ? 'Signing In…' : 'Sign In'}</span>
          </button>
        </form>

        <Link
          to="/"
          className="text-center font-body text-label-sm text-cocoa-gray hover:text-espresso-brown"
        >
          ← Back to Storefront
        </Link>
      </div>
    </div>
  );
}
