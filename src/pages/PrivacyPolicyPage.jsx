import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { BrandLogo } from '../components/ui';

export default function PrivacyPolicyPage() {
  useEffect(() => {
    document.title = 'Privacy Policy — KHAAOPIYO ∞';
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
              Privacy Policy
            </h1>
            <p className="font-body text-body-md text-cocoa-gray">
              KHAAOPIYO operates as a B2B wholesale edible biscuit cup supplier based in Bhiwani, Haryana, India. We respect your privacy and align our practices with India&apos;s Digital Personal Data Protection (DPDP) Act, 2023.
            </p>
          </header>

          <section className="flex flex-col gap-xs">
            <h2 className="font-headline text-title-lg text-espresso-brown">
              1. Information We Collect
            </h2>
            <p className="font-body text-body-md text-cocoa-gray leading-relaxed">
              We do <strong>not</strong> require customer accounts or collect payment card data on this website. The only information processed is what you voluntarily enter to prepare a B2B inquiry:
            </p>
            <ul className="list-disc pl-6 font-body text-body-md text-cocoa-gray space-y-1">
              <li>Bulk Cart selections (flavor names, box quantities, custom sleeve text, and delivery city), stored locally in your own browser.</li>
              <li>Wedding/Event inquiry inputs (event date, guest count, city, and optional sleeve name), which are formatted into a pre-filled WhatsApp message when you click submit.</li>
              <li>Admin sign-in credentials (Email/Password) strictly on the private <code>/admin</code> route, handled directly by Google Firebase Authentication.</li>
            </ul>
          </section>

          <section className="flex flex-col gap-xs">
            <h2 className="font-headline text-title-lg text-espresso-brown">
              2. How We Use Information
            </h2>
            <p className="font-body text-body-md text-cocoa-gray leading-relaxed">
              We use inquiry details shared on WhatsApp solely to confirm bulk product availability, GST invoicing, custom sleeve printing, dispatch timelines, and delivery charges. We do not sell, rent, or trade your data to third parties or run third-party advertising trackers.
            </p>
          </section>

          <section className="flex flex-col gap-xs">
            <h2 className="font-headline text-title-lg text-espresso-brown">
              3. Third-Party Services
            </h2>
            <ul className="list-disc pl-6 font-body text-body-md text-cocoa-gray space-y-1">
              <li><strong>Google Firebase (Firestore &amp; Auth):</strong> hosts product catalog data and authenticates the private admin dashboard.</li>
              <li><strong>Cloudinary:</strong> hosts uploaded product images and short videos.</li>
              <li><strong>WhatsApp (Meta):</strong> opens when you choose to send a bulk order, sample box request, or wedding quote. Messages sent in WhatsApp are governed by WhatsApp&apos;s own privacy policy.</li>
              <li><strong>Vercel:</strong> hosts and serves this website and processes standard HTTP request logs for reliability and security.</li>
            </ul>
          </section>

          <section className="flex flex-col gap-xs">
            <h2 className="font-headline text-title-lg text-espresso-brown">
              4. Browser Storage &amp; Your Choices
            </h2>
            <p className="font-body text-body-md text-cocoa-gray leading-relaxed">
              See our <Link to="/cookies" className="underline text-espresso-brown hover:text-terracotta-hover">Cookie &amp; Local Storage Policy</Link> for the exact keys saved on your device. You can clear them anytime from your browser settings or update your consent preference from the footer.
            </p>
          </section>

          <section className="flex flex-col gap-xs">
            <h2 className="font-headline text-title-lg text-espresso-brown">
              5. Contact &amp; Data Requests
            </h2>
            <p className="font-body text-body-md text-cocoa-gray leading-relaxed">
              To request access to or deletion of any inquiry details previously shared with us on WhatsApp, reach out to KHAAOPIYO (Bhiwani, Haryana, India) at{' '}
              <a
                href="https://wa.me/919728979113"
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-espresso-brown hover:text-terracotta-hover"
              >
                +91 97289 79113
              </a>.
            </p>
          </section>
        </article>
      </main>
    </div>
  );
}
