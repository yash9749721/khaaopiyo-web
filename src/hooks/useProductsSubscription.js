import { useEffect, useState } from 'react';
import { isFirebaseConfigured } from '../config/env';
import { getPreviewProducts, subscribeProducts } from '../api';
import { readStorageJson, writeStorageJson } from '../utils/storage';

const CACHE_KEY = 'khaaopiyo_catalog_cache_v1';
const CACHE_TTL_MS = 5 * 60 * 1000; // 5-minute stale-while-revalidate window

function readFreshCatalogCache(includeHidden) {
  if (includeHidden) return null; // Admin always reads live uncached inventory
  const entry = readStorageJson(CACHE_KEY, null);
  if (!entry || !Array.isArray(entry.items) || !entry.timestamp) return null;
  if (Date.now() - entry.timestamp > CACHE_TTL_MS) return null;
  return entry.items;
}

/**
 * Subscribe to the Firestore `products` collection with lightweight client-side
 * stale-while-revalidate caching (zero Redis needed for a small catalog!).
 * Repeat storefront visitors render cached products instantaneously while live
 * Firestore updates overwrite the cache in the background.
 */
export function useProductsSubscription({
  enabled = true,
  includeHidden = false,
  allowPreviewFallback = false,
} = {}) {
  const initialCached =
    enabled && isFirebaseConfigured ? readFreshCatalogCache(includeHidden) : null;

  const [products, setProducts] = useState(initialCached || []);
  const [loading, setLoading] = useState(Boolean(enabled) && !initialCached);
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

    const cached = readFreshCatalogCache(includeHidden);
    if (cached && cached.length > 0) {
      setProducts(cached);
      setLoading(false);
    } else {
      setLoading(true);
    }

    const unsubscribe = subscribeProducts(
      (items) => {
        setProducts(items);
        setError('');
        setLoading(false);
        if (!includeHidden) {
          writeStorageJson(CACHE_KEY, { items, timestamp: Date.now() });
        }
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
