import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider, ToastProvider } from './store';
import { ErrorBoundary, LoadingSpinner, ToastViewport } from './components/ui';
import StorefrontPage from './pages/StorefrontPage';

// Lazy-load `/admin` and AuthProvider so `/` never downloads Firebase Auth or DnD bundles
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

export default function App() {
  return (
    <ErrorBoundary>
      <ToastProvider>
        <CartProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<StorefrontPage />} />
              <Route
                path="/admin"
                element={
                  <Suspense
                    fallback={<LoadingSpinner label="Loading admin…" fullScreen />}
                  >
                    <AdminRoute />
                  </Suspense>
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
          <ToastViewport />
        </CartProvider>
      </ToastProvider>
    </ErrorBoundary>
  );
}
