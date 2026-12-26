import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { BRAND } from '../../constants/catalog';
import { useCart } from '../../store';
import { BUTTON_BASE, BUTTON_VARIANTS, BrandLogo } from '../../components/ui';

const NAV_LINKS = [
  { href: '#menu', label: 'Menu' },
  { href: '#sample-box', label: 'Sample Box' },
  { href: '#weddings', label: 'Weddings' },
  { href: '#faq', label: 'FAQ' },
];

export default function StorefrontHeader() {
  const { totals, openDrawer } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 w-full bg-ivory-cream/95 backdrop-blur-sm border-b border-warm-oat-border">
      <div className="max-w-[1440px] w-full mx-auto px-md sm:px-lg min-h-[64px] sm:min-h-[72px] py-sm flex items-center justify-between gap-sm sm:gap-md">
        <a href="#" className="inline-flex items-center shrink-0 min-w-0 group">
          <BrandLogo
            size="sm"
            label={BRAND.name}
            subtitle={BRAND.tagline}
            subtitleClassName="hidden sm:block"
            className="transition-transform duration-state-change group-hover:scale-[1.01]"
          />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-xl"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex items-center h-10 font-body text-label-lg text-cocoa-gray hover:text-espresso-brown transition-colors duration-state-change"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-xs sm:gap-sm shrink-0">
          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open bulk cart, ${totals.totalBoxes} boxes`}
            className={`${BUTTON_BASE} ${BUTTON_VARIANTS.secondary} h-10 px-md sm:px-lg gap-xs sm:gap-sm shrink-0 tabular-nums`}
          >
            <ShoppingBag className="w-[18px] h-[18px]" aria-hidden="true" />
            <span>
              <span className="hidden sm:inline">Bulk </span>Cart
            </span>
            <span className="rounded-full bg-terracotta-tint text-terracotta-hover px-2 py-0.5 text-label-sm leading-none">
              {totals.totalBoxes}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-primary-nav"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className={`md:hidden w-10 h-10 rounded-full ${BUTTON_VARIANTS.ghost} border border-warm-oat-border flex items-center justify-center shrink-0`}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Collapsible mobile navigation */}
      {mobileMenuOpen && (
        <nav
          id="mobile-primary-nav"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-warm-oat-border bg-pure-white px-md py-sm"
        >
          <div className="grid grid-cols-2 gap-xs">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center rounded-md py-sm px-md font-body text-label-lg text-espresso-brown hover:bg-ivory-cream transition-colors duration-state-change"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
