/**
 * Standardized application error class and normalizer for Firebase, Cloudinary,
 * and network failures so UI layers display consistent, actionable messages.
 */
export class AppError extends Error {
  /**
   * @param {string} message User-facing error message.
   * @param {object} [options]
   * @param {string} [options.code] Machine-readable error code.
   * @param {string} [options.source] Subsystem ('auth' | 'firestore' | 'cloudinary' | 'config' | 'network').
   * @param {unknown} [options.cause] Original error object.
   */
  constructor(message, { code = 'UNKNOWN_ERROR', source = 'app', cause = null } = {}) {
    super(message);
    this.name = 'AppError';
    this.code = code;
    this.source = source;
    this.cause = cause;
  }
}

const FIREBASE_ERROR_MESSAGES = Object.freeze({
  'auth/invalid-credential':
    'Invalid email or password. Please verify your Firebase Auth credentials.',
  'auth/user-not-found': 'No admin account found for that email address.',
  'auth/wrong-password': 'Incorrect password. Please try again.',
  'auth/invalid-email': 'Please enter a valid email address.',
  'auth/too-many-requests':
    'Too many failed sign-in attempts. Please wait a moment and try again.',
  'auth/network-request-failed':
    'Network error while reaching Firebase. Check your connection and try again.',
  'permission-denied':
    'Permission denied by Firestore rules. Ensure you are signed in and write rules allow authenticated updates.',
  unavailable:
    'Firestore is temporarily unavailable. Check your internet connection and retry.',
  'not-found': 'The requested product record no longer exists.',
});

/**
 * Convert any thrown error into an AppError with a user-safe message.
 * @param {unknown} error
 * @param {string} fallbackMessage
 * @param {string} [source='app']
 * @returns {AppError}
 */
export function normalizeApiError(error, fallbackMessage, source = 'app') {
  if (error instanceof AppError) return error;

  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String(error.code)
      : 'UNKNOWN_ERROR';

  if (code in FIREBASE_ERROR_MESSAGES) {
    return new AppError(FIREBASE_ERROR_MESSAGES[code], {
      code,
      source,
      cause: error,
    });
  }

  const message =
    error instanceof Error && error.message ? error.message : fallbackMessage;

  return new AppError(message, { code, source, cause: error });
}
