import { useEffect, useState } from 'react';
import { isFirebaseConfigured } from '../config/env';
import { getPreviewProducts, subscribeProducts } from '../api';

/**
 * Subscribe to the Firestore `products` collection with normalized loading/error state.
 * Falls back to local preview items on the public storefront when Firebase env vars are absent.
 *
 * @param {object} [options]
 * @param {boolean} [options.enabled=true]
 * @param {boolean} [options.includeHidden=false]
 * @param {boolean} [options.allowPreviewFallback=false]
 */
export function useProductsSubscription({
  enabled = true,
  includeHidden = false,
  allowPreviewFallback = false,
} = {}) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(Boolean(enabled));
  const [error, setError] = useState('');

  useEffect(() => {
    if (!enabled) {
      setLoading(false);
      return undefined;
    }

    if (!isFirebaseConfigured) {
      setProducts(allowPreviewFallback ? getPreviewProducts() : []);
      setError('');
      setLoading(false);
      return undefined;
    }

    setLoading(true);
    const unsubscribe = subscribeProducts(
      (items) => {
        setProducts(items);
        setError('');
        setLoading(false);
      },
      (err) => {
        setError(err?.message || 'Unable to load products.');
        setLoading(false);
      },
      { includeHidden }
    );

    return () => unsubscribe();
  }, [enabled, includeHidden, allowPreviewFallback]);

  return { products, setProducts, loading, error };
}
