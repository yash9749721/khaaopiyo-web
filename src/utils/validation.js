import { MEDIA_CONSTRAINTS } from '../constants/catalog';

/**
 * Validate product form values before writing to Firestore.
 * @param {{ name: string, capacityMl: number|string, pricePerBox: number|string, moq: number|string }} fields
 * @returns {string|null} Error message or null if valid.
 */
export function validateProductInput(fields) {
  const name = String(fields.name || '').trim();
  if (!name) return 'Product name is required.';
  if (name.length > 80) return 'Product name must be 80 characters or fewer.';

  const capacity = Number(fields.capacityMl);
  if (!Number.isFinite(capacity) || capacity < 10 || capacity > 1000) {
    return 'Capacity must be between 10ml and 1000ml.';
  }

  const price = Number(fields.pricePerBox);
  if (!Number.isFinite(price) || price < 0) {
    return 'Price per box must be a valid non-negative number.';
  }

  const moq = Number(fields.moq);
  if (!Number.isInteger(moq) || moq < 1) {
    return 'MOQ must be a whole number of at least 1 box.';
  }

  return null;
}

/**
 * Validate an image or short video file prior to uploading to Cloudinary.
 * @param {File} file
 * @returns {string|null} Error message or null if valid.
 */
export function validateMediaFile(file) {
  if (!file) return 'No file selected.';

  const isSupportedType = MEDIA_CONSTRAINTS.acceptedMimePrefixes.some((prefix) =>
    file.type.startsWith(prefix)
  );
  if (!isSupportedType) {
    return `"${file.name}" is not a supported image or video file.`;
  }

  const isVideo = file.type.startsWith('video/');
  const maxMb = isVideo
    ? MEDIA_CONSTRAINTS.maxVideoSizeMb
    : MEDIA_CONSTRAINTS.maxImageSizeMb;
  const maxBytes = maxMb * 1024 * 1024;

  if (file.size > maxBytes) {
    return `"${file.name}" exceeds the ${maxMb}MB ${isVideo ? 'video' : 'image'} limit.`;
  }

  return null;
}

/**
 * Validate login form inputs cleanly before calling Firebase Auth.
 * @param {string} email
 * @param {string} password
 * @returns {string|null}
 */
export function validateLoginInput(email, password) {
  const trimmedEmail = String(email || '').trim();
  if (!trimmedEmail || !trimmedEmail.includes('@')) {
    return 'Please enter a valid email address.';
  }
  if (!password || String(password).length < 6) {
    return 'Password must be at least 6 characters.';
  }
  return null;
}
