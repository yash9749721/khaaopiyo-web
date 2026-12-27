import { PRICING } from '../constants/catalog';

/**
 * Format an amount in Indian Rupees without decimals.
 * @param {number|string} amount
 * @returns {string}
 */
export function formatInr(amount) {
  const num = Number(amount);
  const safe = Number.isFinite(num) ? num : 0;
  return `₹${safe.toLocaleString('en-IN')}`;
}

/**
 * Calculate and format per-cup pricing from price per 100-cup box.
 * @param {number|string} pricePerBox
 * @returns {string}
 */
export function formatPerCup(pricePerBox) {
  const num = Number(pricePerBox);
  const safe = Number.isFinite(num) ? num : 0;
  return `₹${(safe / PRICING.cupsPerBox).toFixed(2)}`;
}

/**
 * Format a box count with correct singular/plural label.
 * @param {number} count
 * @returns {string}
 */
export function formatBoxesLabel(count) {
  const num = Number(count) || 0;
  return `${num} ${num === 1 ? 'box' : 'boxes'}`;
}

/**
 * Build a concise photo/video count label for admin rows.
 * @param {Array<{type: string}>} media
 * @returns {string}
 */
export function formatMediaSummary(media = []) {
  const photos = media.filter((item) => item?.type !== 'video').length;
  const videos = media.filter((item) => item?.type === 'video').length;

  const parts = [];
  if (photos > 0) parts.push(`${photos} ${photos === 1 ? 'photo' : 'photos'}`);
  if (videos > 0) parts.push(`${videos} ${videos === 1 ? 'video' : 'videos'}`);

  return parts.length > 0 ? parts.join(', ') : 'No media';
}

/**
 * Normalize a category value from external sources into 'desi' or 'cafe'.
 * @param {unknown} category
 * @returns {'desi' | 'cafe'}
 */
export function normalizeCategory(category) {
  const value = String(category || '').toLowerCase();
  if (value.includes('cafe') || value.includes('premium')) return 'cafe';
  return 'desi';
}

/**
 * Derive a matching local WebP URL for static `/images/*` assets while leaving
 * external URLs (e.g., Cloudinary) unchanged.
 * @param {string} url
 * @returns {string|null}
 */
export function toWebpUrl(url) {
  if (typeof url !== 'string') return null;
  const trimmed = url.trim();
  if (!trimmed.startsWith('/images/')) return null;
  if (trimmed.endsWith('.webp')) return trimmed;
  return trimmed.replace(/\.(jpe?g|png)$/i, '.webp');
}

/**
 * Convert comma-separated dietary tags text into a clean string array.
 * @param {string|string[]} rawTags
 * @returns {string[]}
 */
export function parseTagsList(rawTags) {
  if (Array.isArray(rawTags)) {
    return rawTags.map((tag) => String(tag).trim()).filter(Boolean);
  }
  if (typeof rawTags === 'string') {
    return rawTags
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean);
  }
  return [];
}
