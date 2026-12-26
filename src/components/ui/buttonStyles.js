/**
 * Unified storefront button style tokens (4 distinct styles total):
 * 1. primary   — main conversion CTAs
 * 2. secondary — outlined supporting actions
 * 3. ghost     — subtle icon/inline controls
 * 4. tab       — category filter pills
 */

export const BUTTON_BASE =
  'inline-flex items-center justify-center gap-sm rounded-full font-body text-label-lg transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-orange focus-visible:ring-offset-2';

export const BUTTON_VARIANTS = Object.freeze({
  primary:
    'bg-terracotta-orange hover:bg-terracotta-hover text-on-primary px-lg py-sm',
  primaryLg:
    'bg-terracotta-orange hover:bg-terracotta-hover text-on-primary px-lg py-md',
  secondary:
    'bg-pure-white border-[1.5px] border-espresso-brown/30 hover:border-espresso-brown text-espresso-brown px-lg py-sm',
  secondaryLg:
    'bg-pure-white border-[1.5px] border-espresso-brown/30 hover:border-espresso-brown text-espresso-brown px-lg py-md',
  ghost:
    'hover:bg-ivory-cream text-espresso-brown',
  tabActive:
    'bg-espresso-brown text-on-primary px-lg py-sm',
  tabInactive:
    'bg-pure-white border border-warm-oat-border hover:border-espresso-brown text-espresso-brown px-lg py-sm',
});
