/**
 * Safe localStorage helpers that degrade gracefully when storage is unavailable
 * (e.g., private browsing restrictions or quota exceeded).
 */

/**
 * Read and parse a JSON value from localStorage.
 * @template T
 * @param {string} key
 * @param {T} fallback
 * @returns {T}
 */
export function readStorageJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

/**
 * Serialize and persist a JSON value in localStorage.
 * @param {string} key
 * @param {unknown} value
 * @returns {boolean} True when persisted successfully.
 */
export function writeStorageJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
