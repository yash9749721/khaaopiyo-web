import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from 'react';
import { isFirebaseConfigured } from '../config/env';
import { signInWithEmail, signOutUser, subscribeAuthState } from '../api';
import { validateLoginInput } from '../utils/validation';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(!isFirebaseConfigured);
  const [authError, setAuthError] = useState('');
  const [isSigningIn, setIsSigningIn] = useState(false);

  useEffect(() => {
    if (!isFirebaseConfigured) return undefined;
    const unsubscribe = subscribeAuthState((currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  const signIn = useCallback(async (email, password) => {
    const validationError = validateLoginInput(email, password);
    if (validationError) {
      setAuthError(validationError);
      return false;
    }

    setAuthError('');
    setIsSigningIn(true);
    try {
      await signInWithEmail(email, password);
      return true;
    } catch (error) {
      setAuthError(error?.message || 'Could not sign in.');
      return false;
    } finally {
      setIsSigningIn(false);
    }
  }, []);

  const signOut = useCallback(async () => {
    setAuthError('');
    await signOutUser();
  }, []);

  const clearAuthError = useCallback(() => setAuthError(''), []);

  const value = useMemo(
    () => ({
      user,
      authReady,
      authError,
      isSigningIn,
      signIn,
      signOut,
      clearAuthError,
    }),
    [user, authReady, authError, isSigningIn, signIn, signOut, clearAuthError]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider.');
  return ctx;
}
