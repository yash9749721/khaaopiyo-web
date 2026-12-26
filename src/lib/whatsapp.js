import { WHATSAPP_NUMBER } from './firebase';
import { CUPS_PER_BOX, SLEEVE_PRICE_PER_CUP, formatINR } from '../data/constants';

export function buildWhatsAppUrl(message) {
  const phone = WHATSAPP_NUMBER || '919728979113';
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function openWhatsApp(message) {
  window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
}

export function buildCartWhatsAppMessage({
  items,
  sleeveEnabled,
  sleeveText,
  city,
}) {
  const totalBoxes = items.reduce((sum, item) => sum + item.boxes, 0);
  const totalCups = totalBoxes * CUPS_PER_BOX;
  const cupsSubtotal = items.reduce(
    (sum, item) => sum + item.boxes * item.pricePerBox,
    0
  );
  const sleevesCost =
    sleeveEnabled && totalCups > 0
      ? Math.round(totalCups * SLEEVE_PRICE_PER_CUP)
      : 0;
  const grandTotal = cupsSubtotal + sleevesCost;

  const lines = [
    'Hi KHAAOPIYO! I would like to place a B2B bulk order:',
    '',
    ...items.map(
      (item, idx) =>
        `${idx + 1}. ${item.name} (${item.capacityMl}ml) — ${item.boxes} ${
          item.boxes === 1 ? 'box' : 'boxes'
        } (${item.boxes * CUPS_PER_BOX} cups) × ${formatINR(item.pricePerBox)} = ${formatINR(
          item.boxes * item.pricePerBox
        )}`
    ),
    '',
    `Total: ${totalBoxes} ${totalBoxes === 1 ? 'box' : 'boxes'} (${totalCups.toLocaleString(
      'en-IN'
    )} cups)`,
    `Cups Subtotal: ${formatINR(cupsSubtotal)}`,
  ];

  if (sleeveEnabled && totalCups > 0) {
    const label = sleeveText?.trim() ? ` — "${sleeveText.trim()}"` : ' — Standard print';
    lines.push(
      `Custom Sleeves (+₹1.50/cup): ${formatINR(sleevesCost)}${label}`
    );
  } else {
    lines.push('Custom Sleeves: No');
  }

  lines.push(`Delivery City: ${city?.trim() || 'Not specified'}`);
  lines.push(`Estimated Subtotal: ${formatINR(grandTotal)}`);
  lines.push('');
  lines.push('Please confirm availability, dispatch timeline, and delivery charges.');

  return lines.join('\n');
}

export function buildSampleBoxMessage() {
  return 'Hi KHAAOPIYO, I would like to request a Mixed Tasting Sample Box to test your Desi Volume & Premium Cafe edible biscuit cups with our brew.';
}

export function buildWeddingInquiryMessage({ eventDate, guestCount, city, sleeveName }) {
  return [
    'Hi KHAAOPIYO, I would like a quote for a Wedding / Event bulk order:',
    `• Event Date: ${eventDate || 'Upcoming'}`,
    `• Guest Count: ${guestCount || 'Not specified'}`,
    `• City: ${city || 'Not specified'}`,
    `• Custom Sleeve Name: ${sleeveName?.trim() || 'Not decided yet'}`,
    '',
    'Please share recommended flavors, bulk pricing, and dispatch details.',
  ].join('\n');
}

export function buildGeneralInquiryMessage() {
  return 'Hi KHAAOPIYO, I have a B2B bulk edible biscuit cup inquiry.';
}
