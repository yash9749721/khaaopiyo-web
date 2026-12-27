import { isFirebaseConfigured } from '../config/env';
import { requireAuth } from './firebaseClient';
import { normalizeApiError } from './errors';

/**
 * Subscribe to Firebase auth state updates (lazily imports `firebase/auth`).
 * @param {(user: import('firebase/auth').User | null) => void} onChange
 * @returns {() => void} Unsubscribe callback.
 */
export function subscribeAuthState(onChange) {
  if (!isFirebaseConfigured) {
    onChange(null);
    return () => {};
  }

  let cancelled = false;
  let unsubscribe = () => {};

  Promise.all([requireAuth(), import('firebase/auth')])
    .then(([auth, { onAuthStateChanged }]) => {
      if (cancelled) return;
      unsubscribe = onAuthStateChanged(auth, onChange);
    })
    .catch(() => {
      if (!cancelled) onChange(null);
    });

  return () => {
    cancelled = true;
    unsubscribe();
  };
}

/**
 * Sign in an admin user with email and password.
 * @param {string} email
 * @param {string} password
 */
export async function signInWithEmail(email, password) {
  try {
    const [auth, { signInWithEmailAndPassword }] = await Promise.all([
      requireAuth(),
      import('firebase/auth'),
    ]);
    return await signInWithEmailAndPassword(auth, email.trim(), password);
  } catch (error) {
    throw normalizeApiError(error, 'Could not sign in. Please try again.', 'auth');
  }
}

/**
 * Sign out the current admin session.
 */
export async function signOutUser() {
  try {
    const [auth, { signOut }] = await Promise.all([
      requireAuth(),
      import('firebase/auth'),
    ]);
    await signOut(auth);
  } catch (error) {
    throw normalizeApiError(error, 'Could not sign out cleanly.', 'auth');
  }
}
