import {
  collection,
  doc,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  writeBatch,
  serverTimestamp,
  getDocs,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import { DEFAULT_SEED_PRODUCTS, normalizeCategory } from '../data/constants';

const COLLECTION_NAME = 'products';

function normalizeMedia(data) {
  if (Array.isArray(data.media) && data.media.length > 0) {
    return data.media
      .filter((m) => m && typeof m.url === 'string' && m.url.trim().length > 0)
      .map((m) => ({
        type: m.type === 'video' ? 'video' : 'image',
        url: m.url.trim(),
      }));
  }
  if (typeof data.imageUrl === 'string' && data.imageUrl.trim().length > 0) {
    return [{ type: 'image', url: data.imageUrl.trim() }];
  }
  return [{ type: 'image', url: '/images/cup-shahi-kesar.jpg' }];
}

export function normalizeProduct(id, raw = {}) {
  const dietaryTags = Array.isArray(raw.dietaryTags)
    ? raw.dietaryTags
    : typeof raw.dietaryTags === 'string'
    ? raw.dietaryTags
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
    : ['100% Eggless'];

  return {
    id,
    name: raw.name || 'Untitled Cup',
    category: normalizeCategory(raw.category),
    capacityMl: Number(raw.capacityMl ?? raw.capacity ?? 75) || 75,
    pricePerBox: Number(raw.pricePerBox ?? raw.boxPrice ?? 550) || 0,
    moq: Math.max(1, Number(raw.moq ?? 1) || 1),
    bestFor: raw.bestFor || '',
    dietaryTags,
    description: raw.description || '',
    media: normalizeMedia(raw),
    inStock: raw.inStock !== false,
    orderIndex: Number.isFinite(Number(raw.orderIndex))
      ? Number(raw.orderIndex)
      : 9999,
  };
}

export function subscribeProducts(onData, onError, { includeHidden = false } = {}) {
  if (!isFirebaseConfigured || !db) {
    onData([]);
    return () => {};
  }

  const colRef = collection(db, COLLECTION_NAME);
  return onSnapshot(
    colRef,
    (snapshot) => {
      const items = snapshot.docs
        .map((d) => normalizeProduct(d.id, d.data()))
        .filter((p) => (includeHidden ? true : p.inStock !== false))
        .sort((a, b) => a.orderIndex - b.orderIndex);
      onData(items);
    },
    (err) => {
      console.error('Firestore products listener error:', err);
      if (onError) onError(err);
    }
  );
}

export async function createProduct(payload) {
  const colRef = collection(db, COLLECTION_NAME);
  const existing = await getDocs(colRef);
  const maxOrder = existing.docs.reduce((max, d) => {
    const idx = Number(d.data().orderIndex);
    return Number.isFinite(idx) ? Math.max(max, idx) : max;
  }, -1);

  return addDoc(colRef, {
    ...payload,
    category: normalizeCategory(payload.category),
    capacityMl: Number(payload.capacityMl) || 75,
    pricePerBox: Number(payload.pricePerBox) || 0,
    moq: Math.max(1, Number(payload.moq) || 1),
    inStock: payload.inStock !== false,
    orderIndex: Number.isFinite(Number(payload.orderIndex))
      ? Number(payload.orderIndex)
      : maxOrder + 1,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function updateProduct(id, partial) {
  const docRef = doc(db, COLLECTION_NAME, id);
  const clean = { ...partial, updatedAt: serverTimestamp() };
  if ('category' in clean) clean.category = normalizeCategory(clean.category);
  if ('capacityMl' in clean) clean.capacityMl = Number(clean.capacityMl) || 75;
  if ('pricePerBox' in clean) clean.pricePerBox = Number(clean.pricePerBox) || 0;
  if ('moq' in clean) clean.moq = Math.max(1, Number(clean.moq) || 1);
  return updateDoc(docRef, clean);
}

export async function deleteProduct(id) {
  const docRef = doc(db, COLLECTION_NAME, id);
  return deleteDoc(docRef);
}

export async function batchReorderProducts(orderedProducts) {
  const batch = writeBatch(db);
  orderedProducts.forEach((product, index) => {
    const docRef = doc(db, COLLECTION_NAME, product.id);
    batch.update(docRef, {
      orderIndex: index,
      updatedAt: serverTimestamp(),
    });
  });
  return batch.commit();
}

export async function seedDefaultProducts() {
  const colRef = collection(db, COLLECTION_NAME);
  const batch = writeBatch(db);
  DEFAULT_SEED_PRODUCTS.forEach((item, index) => {
    const ref = doc(colRef);
    batch.set(ref, {
      name: item.name,
      category: item.category,
      capacityMl: item.capacityMl,
      pricePerBox: item.pricePerBox,
      moq: item.moq,
      bestFor: item.bestFor,
      dietaryTags: item.dietaryTags,
      description: item.description,
      media: item.media,
      inStock: true,
      orderIndex: index,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  });
  return batch.commit();
}

export function getPreviewProducts() {
  return DEFAULT_SEED_PRODUCTS.map((item, idx) =>
    normalizeProduct(`preview-${idx}`, item)
  );
}
