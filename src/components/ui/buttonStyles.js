/**
 * Unified storefront button style tokens (4 distinct styles total):
 * 1. primary   — main conversion CTAs (transparent border keeps exact height parity with secondary)
 * 2. secondary — outlined supporting actions
 * 3. ghost     — subtle icon/inline controls
 * 4. tab       — category filter pills
 */

export const BUTTON_BASE =
  'inline-flex items-center justify-center gap-sm rounded-full font-body text-label-lg leading-none transition-[colors,transform] duration-state-change active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-orange focus-visible:ring-offset-2';

export const BUTTON_VARIANTS = Object.freeze({
  primary:
    'border-[1.5px] border-transparent bg-terracotta-orange hover:bg-terracotta-hover text-on-primary h-10 px-lg',
  primaryLg:
    'border-[1.5px] border-transparent bg-terracotta-orange hover:bg-terracotta-hover text-on-primary h-12 px-lg',
  secondary:
    'border-[1.5px] border-espresso-brown/30 bg-pure-white hover:border-espresso-brown text-espresso-brown h-10 px-lg',
  secondaryLg:
    'border-[1.5px] border-espresso-brown/30 bg-pure-white hover:border-espresso-brown text-espresso-brown h-12 px-lg',
  ghost:
    'hover:bg-ivory-cream text-espresso-brown',
  tabActive:
    'border-[1.5px] border-transparent bg-espresso-brown text-on-primary h-10 px-md sm:px-lg',
  tabInactive:
    'border-[1.5px] border-warm-oat-border bg-pure-white hover:border-espresso-brown text-espresso-brown h-10 px-md sm:px-lg',
});
