import { env } from '../config/env';
import { PRICING } from '../constants/catalog';
import { formatBoxesLabel, formatInr } from '../utils/formatters';

/**
 * Build a WhatsApp click-to-chat URL with pre-filled encoded text.
 * @param {string} message
 * @returns {string}
 */
export function buildWhatsAppUrl(message) {
  if (!env.whatsappNumber) return '#';
  return `https://wa.me/${env.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Open a WhatsApp chat tab safely when a number is configured.
 * @param {string} message
 * @returns {boolean} True if opened, false if missing phone config.
 */
export function openWhatsApp(message) {
  if (!env.whatsappNumber) return false;
  window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  return true;
}

/**
 * Compute cart totals from items and custom sleeve toggle.
 */
export function calculateCartTotals(items, sleeveEnabled) {
  const totalBoxes = items.reduce((sum, item) => sum + item.boxes, 0);
  const totalCups = totalBoxes * PRICING.cupsPerBox;
  const cupsSubtotal = items.reduce(
    (sum, item) => sum + item.boxes * item.pricePerBox,
    0
  );
  const sleevesCost =
    sleeveEnabled && totalCups > 0
      ? Math.round(totalCups * PRICING.sleevePricePerCup)
      : 0;
  const grandTotal = cupsSubtotal + sleevesCost;

  return { totalBoxes, totalCups, cupsSubtotal, sleevesCost, grandTotal };
}

/**
 * Build an itemized bulk order message for WhatsApp checkout.
 */
export function buildCartOrderMessage({
  items,
  sleeveEnabled,
  sleeveText,
  city,
}) {
  const totals = calculateCartTotals(items, sleeveEnabled);
  const lines = [
    'Hi KHAAOPIYO ∞! I would like to place a B2B bulk order:',
    '',
    ...items.map(
      (item, idx) =>
        `${idx + 1}. ${item.name} (${item.capacityMl}ml) — ${formatBoxesLabel(
          item.boxes
        )} (${item.boxes * PRICING.cupsPerBox} cups) × ${formatInr(
          item.pricePerBox
        )} = ${formatInr(item.boxes * item.pricePerBox)}`
    ),
    '',
    `Total: ${formatBoxesLabel(totals.totalBoxes)} (${totals.totalCups.toLocaleString(
      'en-IN'
    )} cups)`,
    `Cups Subtotal: ${formatInr(totals.cupsSubtotal)}`,
  ];

  if (sleeveEnabled && totals.totalCups > 0) {
    const label = sleeveText?.trim()
      ? ` — "${sleeveText.trim()}"`
      : ' — Standard print';
    lines.push(
      `Custom Sleeves (+₹${PRICING.sleevePricePerCup.toFixed(2)}/cup): ${formatInr(
        totals.sleevesCost
      )}${label}`
    );
  } else {
    lines.push('Custom Sleeves: No');
  }

  lines.push(`Delivery City: ${city?.trim() || 'Not specified'}`);
  lines.push(`Estimated Subtotal: ${formatInr(totals.grandTotal)}`);
  lines.push('');
  lines.push(
    'Please confirm availability, dispatch timeline, and delivery charges.'
  );

  return lines.join('\n');
}

export function buildSampleBoxMessage() {
  return 'Hi KHAAOPIYO ∞, I would like to request a Mixed Tasting Sample Box to test your Desi Volume & Premium Cafe edible biscuit cups with our brew.';
}

export function buildWeddingInquiryMessage({
  eventDate,
  guestCount,
  city,
  sleeveName,
}) {
  return [
    'Hi KHAAOPIYO ∞, I would like a quote for a Wedding / Event bulk order:',
    `• Event Date: ${eventDate || 'Upcoming'}`,
    `• Guest Count: ${guestCount || 'Not specified'}`,
    `• City: ${city || 'Not specified'}`,
    `• Custom Sleeve Name: ${sleeveName?.trim() || 'Not decided yet'}`,
    '',
    'Please share recommended flavors, bulk pricing, and dispatch details.',
  ].join('\n');
}

export function buildGeneralInquiryMessage() {
  return 'Hi KHAAOPIYO ∞, I have a B2B bulk edible biscuit cup inquiry.';
}
