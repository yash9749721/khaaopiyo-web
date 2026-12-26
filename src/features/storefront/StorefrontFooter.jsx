import { BrandLogo } from '../../components/ui';

export default function StorefrontFooter() {
  return (
    <footer className="border-t border-warm-oat-border bg-pure-white">
      <div className="max-w-[1440px] w-full mx-auto px-md sm:px-lg pt-lg sm:pt-xl pb-24 flex flex-col md:flex-row items-center justify-between gap-md text-center md:text-left">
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
    </footer>
  );
}
