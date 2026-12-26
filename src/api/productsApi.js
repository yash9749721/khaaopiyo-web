import {
  collection,
  doc,
  onSnapshot,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  writeBatch,
  serverTimestamp,
} from 'firebase/firestore';
import { BRAND, DEFAULT_SEED_PRODUCTS } from '../constants/catalog';
import { isFirebaseConfigured } from '../config/env';
import { normalizeCategory, parseTagsList } from '../utils/formatters';
import { firebaseDb, requireDb } from './firebaseClient';
import { normalizeApiError } from './errors';

const PRODUCTS_COLLECTION = 'products';

/**
 * Normalize legacy or malformed media records into a clean typed list.
 * @param {Record<string, any>} data
 * @returns {Array<{ type: 'image' | 'video', url: string }>}
 */
function normalizeMedia(data) {
  if (Array.isArray(data.media) && data.media.length > 0) {
    const valid = data.media
      .filter((item) => item && typeof item.url === 'string' && item.url.trim())
      .map((item) => ({
        type: item.type === 'video' ? 'video' : 'image',
        url: item.url.trim(),
      }));
    if (valid.length > 0) return valid;
  }

  if (typeof data.imageUrl === 'string' && data.imageUrl.trim()) {
    return [{ type: 'image', url: data.imageUrl.trim() }];
  }

  return [{ type: 'image', url: BRAND.fallbackProductImageUrl }];
}

/**
 * Normalize a raw Firestore product document into a predictable domain model.
 * @param {string} id
 * @param {Record<string, any>} raw
 */
export function normalizeProduct(id, raw = {}) {
  const tags = parseTagsList(raw.dietaryTags);
  const parsedOrder = Number(raw.orderIndex);

  return {
    id,
    name: String(raw.name || 'Untitled Cup').trim(),
    category: normalizeCategory(raw.category),
    capacityMl: Number(raw.capacityMl ?? raw.capacity ?? 75) || 75,
    pricePerBox: Number(raw.pricePerBox ?? raw.boxPrice ?? 0) || 0,
    moq: Math.max(1, Number(raw.moq ?? 1) || 1),
    bestFor: String(raw.bestFor || '').trim(),
    dietaryTags: tags.length > 0 ? tags : ['100% Eggless'],
    description: String(raw.description || '').trim(),
    media: normalizeMedia(raw),
    inStock: raw.inStock !== false,
    orderIndex: Number.isFinite(parsedOrder) ? parsedOrder : 9999,
  };
}

/**
 * Prepare a sanitized Firestore payload for creating or updating a product.
 * @param {Record<string, any>} payload
 */
function sanitizeProductPayload(payload) {
  const clean = {};

  if ('name' in payload) clean.name = String(payload.name || '').trim();
  if ('category' in payload) clean.category = normalizeCategory(payload.category);
  if ('capacityMl' in payload) clean.capacityMl = Number(payload.capacityMl) || 75;
  if ('pricePerBox' in payload) clean.pricePerBox = Math.max(0, Number(payload.pricePerBox) || 0);
  if ('moq' in payload) clean.moq = Math.max(1, Math.round(Number(payload.moq) || 1));
  if ('bestFor' in payload) clean.bestFor = String(payload.bestFor || '').trim();
  if ('dietaryTags' in payload) clean.dietaryTags = parseTagsList(payload.dietaryTags);
  if ('description' in payload) clean.description = String(payload.description || '').trim();
  if ('media' in payload) clean.media = Array.isArray(payload.media) ? payload.media : [];
  if ('inStock' in payload) clean.inStock = payload.inStock !== false;
  if ('orderIndex' in payload && Number.isFinite(Number(payload.orderIndex))) {
    clean.orderIndex = Number(payload.orderIndex);
  }

  return clean;
}

/**
 * Subscribe to real-time product updates ordered ascending by `orderIndex`.
 * Client-side sorting ensures docs without `orderIndex` are never dropped.
 */
export function subscribeProducts(onData, onError, { includeHidden = false } = {}) {
  if (!isFirebaseConfigured || !firebaseDb) {
    onData([]);
    return () => {};
  }

  const colRef = collection(firebaseDb, PRODUCTS_COLLECTION);
  return onSnapshot(
    colRef,
    (snapshot) => {
      const items = snapshot.docs
        .map((docSnap) => normalizeProduct(docSnap.id, docSnap.data()))
        .filter((product) => (includeHidden ? true : product.inStock !== false))
        .sort((a, b) => a.orderIndex - b.orderIndex);
      onData(items);
    },
    (error) => {
      if (onError) {
        onError(
          normalizeApiError(error, 'Unable to load products from Firestore.', 'firestore')
        );
      }
    }
  );
}

/**
 * Create a new product at the end of the catalog order.
 */
export async function createProduct(payload) {
  try {
    const db = requireDb();
    const colRef = collection(db, PRODUCTS_COLLECTION);
    const snapshot = await getDocs(colRef);
    const maxOrder = snapshot.docs.reduce((max, docSnap) => {
      const idx = Number(docSnap.data().orderIndex);
      return Number.isFinite(idx) ? Math.max(max, idx) : max;
    }, -1);

    const sanitized = sanitizeProductPayload(payload);
    return await addDoc(colRef, {
      ...sanitized,
      inStock: sanitized.inStock !== false,
      orderIndex: sanitized.orderIndex ?? maxOrder + 1,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    throw normalizeApiError(error, 'Could not create product.', 'firestore');
  }
}

/**
 * Partially update an existing product document.
 */
export async function updateProduct(id, partial) {
  try {
    const db = requireDb();
    const docRef = doc(db, PRODUCTS_COLLECTION, id);
    await updateDoc(docRef, {
      ...sanitizeProductPayload(partial),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    throw normalizeApiError(error, 'Could not update product.', 'firestore');
  }
}

/**
 * Delete a product document by ID.
 */
export async function deleteProduct(id) {
  try {
    const db = requireDb();
    const docRef = doc(db, PRODUCTS_COLLECTION, id);
    await deleteDoc(docRef);
  } catch (error) {
    throw normalizeApiError(error, 'Could not delete product.', 'firestore');
  }
}

/**
 * Persist a new catalog ordering atomically with a Firestore write batch.
 */
export async function batchReorderProducts(orderedProducts) {
  try {
    const db = requireDb();
    const batch = writeBatch(db);
    orderedProducts.forEach((product, index) => {
      const docRef = doc(db, PRODUCTS_COLLECTION, product.id);
      batch.update(docRef, {
        orderIndex: index,
        updatedAt: serverTimestamp(),
      });
    });
    await batch.commit();
  } catch (error) {
    throw normalizeApiError(error, 'Failed to save new catalog order.', 'firestore');
  }
}

/**
 * Insert the default 8 KHAAOPIYO flavors into Firestore.
 */
export async function seedDefaultProducts() {
  try {
    const db = requireDb();
    const colRef = collection(db, PRODUCTS_COLLECTION);
    const batch = writeBatch(db);

    DEFAULT_SEED_PRODUCTS.forEach((item, index) => {
      const docRef = doc(colRef);
      batch.set(docRef, {
        name: item.name,
        category: item.category,
        capacityMl: item.capacityMl,
        pricePerBox: item.pricePerBox,
        moq: item.moq,
        bestFor: item.bestFor,
        dietaryTags: [...item.dietaryTags],
        description: item.description,
        media: item.media.map((m) => ({ ...m })),
        inStock: true,
        orderIndex: index,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    });

    await batch.commit();
  } catch (error) {
    throw normalizeApiError(error, 'Failed to seed default flavors.', 'firestore');
  }
}

/**
 * Return local preview copies of the default catalog when Firebase is unconfigured.
 */
export function getPreviewProducts() {
  return DEFAULT_SEED_PRODUCTS.map((item, idx) =>
    normalizeProduct(`preview-${idx}`, item)
  );
}
