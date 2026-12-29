import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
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
  { id: 'about', to: '/about', label: 'About Us' },
];

export default function StorefrontHeader({ revealActive = true }) {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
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

  // Scroll-active navbar highlight tracking visible section on home page
  useEffect(() => {
    if (!isHome) {
      setActiveSection(pathname === '/about' ? 'about' : '');
      return undefined;
    }
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const sections = NAV_LINKS.filter((l) => l.href)
      .map((l) => document.getElementById(l.id))
      .filter(Boolean);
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
  }, [isHome, pathname]);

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
      className={`sticky top-0 z-30 w-full backdrop-blur-xl border-b transition-[box-shadow,border-color,background-color] duration-200 ${
        isScrolled
          ? 'bg-pure-white/85 border-kraft-border/60 shadow-[0_8px_28px_rgba(43,22,14,0.08)]'
          : 'bg-pure-white/75 border-warm-oat-border/80'
      } ${revealActive ? 'hero-header-reveal' : 'opacity-0'}`}
    >
      <div
        className={`max-w-[1440px] w-full mx-auto px-md sm:px-lg flex items-center justify-between gap-sm sm:gap-md transition-[padding,min-height] duration-200 ${
          isScrolled
            ? 'min-h-[56px] sm:min-h-[60px] py-1.5'
            : 'min-h-[64px] sm:min-h-[72px] py-sm'
        }`}
      >
        {isHome ? (
          <a href="#" className="inline-flex items-center shrink-0 min-w-0 group">
            <BrandLogo
              size="sm"
              label={BRAND.name}
              subtitle={BRAND.tagline}
              subtitleClassName="hidden sm:block"
              className="transition-transform duration-state-change group-hover:scale-[1.01]"
            />
          </a>
        ) : (
          <Link to="/" className="inline-flex items-center shrink-0 min-w-0 group">
            <BrandLogo
              size="sm"
              label={BRAND.name}
              subtitle={BRAND.tagline}
              subtitleClassName="hidden sm:block"
              className="transition-transform duration-state-change group-hover:scale-[1.01]"
            />
          </Link>
        )}

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-lg xl:gap-xl bg-ivory-cream/70 border border-warm-oat-border/80 rounded-full px-lg xl:px-xl py-0.5 backdrop-blur-md"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            const classes = `relative inline-flex items-center h-10 font-body text-label-lg whitespace-nowrap transition-colors duration-state-change ${
              isActive
                ? 'text-espresso-brown'
                : 'text-cocoa-gray hover:text-espresso-brown'
            }`;
            const indicator = (
              <span
                aria-hidden="true"
                className={`absolute bottom-1.5 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-terracotta-orange transition-all duration-200 ${
                  isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
                }`}
              />
            );

            if (link.to) {
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  aria-current={isActive ? 'page' : undefined}
                  className={classes}
                >
                  {link.label}
                  {indicator}
                </Link>
              );
            }

            return (
              <a
                key={link.href}
                href={isHome ? link.href : `/${link.href}`}
                aria-current={isActive ? 'true' : undefined}
                className={classes}
              >
                {link.label}
                {indicator}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-xs sm:gap-sm shrink-0">
          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open bulk cart, ${totals.totalBoxes} boxes`}
            className={`${BUTTON_BASE} border-[1.5px] border-espresso-brown/25 bg-pure-white/85 backdrop-blur-md hover:border-espresso-brown text-espresso-brown h-10 px-3 sm:px-lg gap-1.5 sm:gap-sm shrink-0 tabular-nums shadow-sm shadow-espresso-brown/5`}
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
            className="lg:hidden w-10 h-10 rounded-full hover:bg-ivory-cream text-espresso-brown border border-warm-oat-border flex items-center justify-center shrink-0 active:scale-[0.95] transition-transform duration-150"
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
          className="lg:hidden border-t border-warm-oat-border/80 bg-pure-white/95 backdrop-blur-xl px-md py-sm"
        >
          <div className="grid grid-cols-2 gap-xs">
            {NAV_LINKS.map((link, idx) => {
              const isOddLast = NAV_LINKS.length % 2 === 1 && idx === NAV_LINKS.length - 1;
              const mobileClasses = `flex items-center justify-center rounded-md py-sm px-md font-body text-label-lg transition-colors duration-state-change ${
                isOddLast ? 'col-span-2 ' : ''
              }${
                activeSection === link.id
                  ? 'bg-terracotta-tint text-terracotta-hover'
                  : 'text-espresso-brown hover:bg-ivory-cream'
              }`;

              if (link.to) {
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={mobileClasses}
                  >
                    {link.label}
                  </Link>
                );
              }

              return (
                <a
                  key={link.href}
                  href={isHome ? link.href : `/${link.href}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={mobileClasses}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}

      <ScrollProgressBar />
    </header>
  );
}
