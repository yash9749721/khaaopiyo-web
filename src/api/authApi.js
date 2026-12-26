import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { isFirebaseConfigured } from '../config/env';
import { firebaseAuth, requireAuth } from './firebaseClient';
import { normalizeApiError } from './errors';

/**
 * Subscribe to Firebase auth state updates.
 * @param {(user: import('firebase/auth').User | null) => void} onChange
 * @returns {() => void} Unsubscribe callback.
 */
export function subscribeAuthState(onChange) {
  if (!isFirebaseConfigured || !firebaseAuth) {
    onChange(null);
    return () => {};
  }
  return onAuthStateChanged(firebaseAuth, onChange);
}

/**
 * Sign in an admin user with email and password.
 * @param {string} email
 * @param {string} password
 */
export async function signInWithEmail(email, password) {
  try {
    const auth = requireAuth();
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
    const auth = requireAuth();
    await signOut(auth);
  } catch (error) {
    throw normalizeApiError(error, 'Could not sign out cleanly.', 'auth');
  }
}
