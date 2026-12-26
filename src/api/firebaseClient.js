import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { env, isFirebaseConfigured } from '../config/env';
import { AppError } from './errors';

let firebaseApp = null;
let firebaseAuth = null;
let firebaseDb = null;

if (isFirebaseConfigured) {
  firebaseApp = getApps().length ? getApps()[0] : initializeApp(env.firebase);
  firebaseAuth = getAuth(firebaseApp);
  firebaseDb = getFirestore(firebaseApp);
}

/**
 * Ensure Firebase Auth is available before running auth operations.
 */
export function requireAuth() {
  if (!isFirebaseConfigured || !firebaseAuth) {
    throw new AppError(
      'Firebase Authentication is not configured. Set VITE_FIREBASE_* keys in .env.local or Vercel.',
      { code: 'FIREBASE_NOT_CONFIGURED', source: 'config' }
    );
  }
  return firebaseAuth;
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

export { firebaseApp, firebaseAuth, firebaseDb };
