import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider, ToastProvider } from './store';
import {
  ConsentBanner,
  ErrorBoundary,
  LoadingSpinner,
  ToastViewport,
} from './components/ui';
import StorefrontPage from './pages/StorefrontPage';

// Lazy-load secondary routes so `/` stays lean and fast
const AdminRoute = lazy(async () => {
  const [{ AuthProvider }, { default: AdminPage }] = await Promise.all([
    import('./store/AuthContext'),
    import('./pages/AdminPage'),
  ]);
  return {
    default: function LazyAdminRoute() {
      return (
        <AuthProvider>
          <AdminPage />
        </AuthProvider>
      );
    },
  };
});
const AboutPage = lazy(() => import('./pages/AboutPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));
const CookiePolicyPage = lazy(() => import('./pages/CookiePolicyPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

export default function App() {
  return (
    <ErrorBoundary>
      <ToastProvider>
        <CartProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<StorefrontPage />} />
              <Route
                path="/about"
                element={
                  <Suspense fallback={<LoadingSpinner label="Loading page…" fullScreen />}>
                    <AboutPage />
                  </Suspense>
                }
              />
              <Route
                path="/admin"
                element={
                  <Suspense fallback={<LoadingSpinner label="Loading admin…" fullScreen />}>
                    <AdminRoute />
                  </Suspense>
                }
              />
              <Route
                path="/privacy"
                element={
                  <Suspense fallback={<LoadingSpinner label="Loading page…" fullScreen />}>
                    <PrivacyPolicyPage />
                  </Suspense>
                }
              />
              <Route
                path="/cookies"
                element={
                  <Suspense fallback={<LoadingSpinner label="Loading page…" fullScreen />}>
                    <CookiePolicyPage />
                  </Suspense>
                }
              />
              <Route
                path="*"
                element={
                  <Suspense fallback={<LoadingSpinner label="Loading page…" fullScreen />}>
                    <NotFoundPage />
                  </Suspense>
                }
              />
            </Routes>
            <ConsentBanner />
          </BrowserRouter>
          <ToastViewport />
        </CartProvider>
      </ToastProvider>
    </ErrorBoundary>
  );
}
