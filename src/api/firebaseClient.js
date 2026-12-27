import { initializeApp, getApps } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { env, isFirebaseConfigured } from '../config/env';
import { AppError } from './errors';

let firebaseApp = null;
let firebaseDb = null;

if (isFirebaseConfigured) {
  firebaseApp = getApps().length ? getApps()[0] : initializeApp(env.firebase);
  firebaseDb = getFirestore(firebaseApp);
}

/**
 * Lazily initialize Firebase Auth only when `/admin` actually loads,
 * keeping the Auth SDK out of the public storefront bundle.
 */
export async function requireAuth() {
  if (!isFirebaseConfigured || !firebaseApp) {
    throw new AppError(
      'Firebase Authentication is not configured. Set VITE_FIREBASE_* keys in .env.local or Vercel.',
      { code: 'FIREBASE_NOT_CONFIGURED', source: 'config' }
    );
  }
  const { getAuth } = await import('firebase/auth');
  return getAuth(firebaseApp);
}

/**
 * Ensure Firestore is available before running database operations.
 */
export function requireDb() {
  if (!isFirebaseConfigured || !firebaseDb) {
    throw new AppError(
      'Firestore is not configured. Set VITE_FIREBASE_* keys in .env.local or Vercel.',
      { code: 'FIREBASE_NOT_CONFIGURED', source: 'config' }
    );
  }
  return firebaseDb;
}

export { firebaseApp, firebaseDb };
