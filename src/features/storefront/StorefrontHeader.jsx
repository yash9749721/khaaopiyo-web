import { useEffect, useRef, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { BRAND } from '../../constants/catalog';
import { useCart } from '../../store';
import { BUTTON_BASE, BrandLogo } from '../../components/ui';
import { ScrollProgressBar } from '../../components/motion';

const NAV_LINKS = [
  { id: 'menu', href: '#menu', label: 'Menu' },
  { id: 'sample-box', href: '#sample-box', label: 'Sample Box' },
  { id: 'weddings', href: '#weddings', label: 'Weddings' },
  { id: 'faq', href: '#faq', label: 'FAQ' },
];

export default function StorefrontHeader() {
  const { totals, openDrawer } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [badgePop, setBadgePop] = useState(false);
  const prevBoxesRef = useRef(totals.totalBoxes);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-active navbar highlight tracking visible section
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.4, 0.7] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Pop cart counter badge when items are added
  useEffect(() => {
    if (totals.totalBoxes > prevBoxesRef.current) {
      setBadgePop(false);
      const raf = window.requestAnimationFrame(() => setBadgePop(true));
      const timer = window.setTimeout(() => setBadgePop(false), 420);
      prevBoxesRef.current = totals.totalBoxes;
      return () => {
        window.cancelAnimationFrame(raf);
        window.clearTimeout(timer);
      };
    }
    prevBoxesRef.current = totals.totalBoxes;
    return undefined;
  }, [totals.totalBoxes]);

  return (
    <header
      className={`sticky top-0 z-30 w-full bg-ivory-cream/95 backdrop-blur-sm border-b transition-[box-shadow,border-color,background-color] duration-200 ${
        isScrolled
          ? 'border-kraft-border/60 shadow-[0_6px_24px_rgba(43,22,14,0.06)]'
          : 'border-warm-oat-border'
      }`}
    >
      <div
        className={`max-w-[1440px] w-full mx-auto px-md sm:px-lg flex items-center justify-between gap-sm sm:gap-md transition-[padding,min-height] duration-200 ${
          isScrolled
            ? 'min-h-[56px] sm:min-h-[60px] py-1.5'
            : 'min-h-[64px] sm:min-h-[72px] py-sm'
        }`}
      >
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
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                className={`relative inline-flex items-center h-10 font-body text-label-lg transition-colors duration-state-change ${
                  isActive
                    ? 'text-espresso-brown'
                    : 'text-cocoa-gray hover:text-espresso-brown'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-1.5 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-terracotta-orange transition-all duration-200 ${
                    isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-xs sm:gap-sm shrink-0">
          <button
            type="button"
            onClick={openDrawer}
            data-magnetic
            aria-label={`Open bulk cart, ${totals.totalBoxes} boxes`}
            className={`${BUTTON_BASE} border-[1.5px] border-espresso-brown/30 bg-pure-white hover:border-espresso-brown text-espresso-brown h-10 px-3 sm:px-lg gap-1.5 sm:gap-sm shrink-0 tabular-nums transition-transform duration-150`}
          >
            <ShoppingBag className="w-[18px] h-[18px]" aria-hidden="true" />
            <span>
              <span className="hidden sm:inline">Bulk </span>Cart
            </span>
            <span
              className={`rounded-full bg-terracotta-tint text-terracotta-hover px-2 py-0.5 text-label-sm leading-none ${
                badgePop ? 'cart-badge-pop' : ''
              }`}
            >
              {totals.totalBoxes}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-primary-nav"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden w-10 h-10 rounded-full hover:bg-ivory-cream text-espresso-brown border border-warm-oat-border flex items-center justify-center shrink-0 active:scale-[0.95] transition-transform duration-150"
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
                className={`flex items-center justify-center rounded-md py-sm px-md font-body text-label-lg transition-colors duration-state-change ${
                  activeSection === link.id
                    ? 'bg-terracotta-tint text-terracotta-hover'
                    : 'text-espresso-brown hover:bg-ivory-cream'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}

      <ScrollProgressBar />
    </header>
  );
}
