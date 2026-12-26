import { createContext, useContext, useState, useMemo, useCallback, useEffect } from 'react';
import { CUPS_PER_BOX, SLEEVE_PRICE_PER_CUP } from '../data/constants';

const CartContext = createContext(null);
const STORAGE_KEY = 'khaaopiyo_bulk_cart_v1';

function loadInitialCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { items: [], sleeveEnabled: false, sleeveText: '', city: '' };
    const parsed = JSON.parse(raw);
    return {
      items: Array.isArray(parsed.items) ? parsed.items : [],
      sleeveEnabled: Boolean(parsed.sleeveEnabled),
      sleeveText: typeof parsed.sleeveText === 'string' ? parsed.sleeveText : '',
      city: typeof parsed.city === 'string' ? parsed.city : '',
    };
  } catch {
    return { items: [], sleeveEnabled: false, sleeveText: '', city: '' };
  }
}

export function CartProvider({ children }) {
  const [state, setState] = useState(loadInitialCart);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  const addItem = useCallback((product, requestedBoxes) => {
    const moq = Math.max(1, Number(product.moq) || 1);
    const qtyToAdd = Math.max(moq, Number(requestedBoxes) || moq);
    const cover =
      product.media?.find((m) => m.type === 'image')?.url ||
      product.media?.[0]?.url ||
      '/images/cup-shahi-kesar.jpg';

    setState((prev) => {
      const idx = prev.items.findIndex((i) => i.id === product.id);
      if (idx >= 0) {
        const updated = [...prev.items];
        updated[idx] = {
          ...updated[idx],
          name: product.name,
          capacityMl: product.capacityMl,
          pricePerBox: product.pricePerBox,
          moq,
          image: cover,
          boxes: Math.max(moq, updated[idx].boxes + qtyToAdd),
        };
        return { ...prev, items: updated };
      }
      return {
        ...prev,
        items: [
          ...prev.items,
          {
            id: product.id,
            name: product.name,
            capacityMl: product.capacityMl,
            pricePerBox: product.pricePerBox,
            moq,
            image: cover,
            boxes: qtyToAdd,
          },
        ],
      };
    });
  }, []);

  const updateBoxes = useCallback((id, nextBoxes) => {
    setState((prev) => ({
      ...prev,
      items: prev.items.map((item) => {
        if (item.id !== id) return item;
        const clamped = Math.max(item.moq, Number(nextBoxes) || item.moq);
        return { ...item, boxes: clamped };
      }),
    }));
  }, []);

  const removeItem = useCallback((id) => {
    setState((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== id),
    }));
  }, []);

  const setSleeveEnabled = useCallback((enabled) => {
    setState((prev) => ({ ...prev, sleeveEnabled: Boolean(enabled) }));
  }, []);

  const setSleeveText = useCallback((text) => {
    setState((prev) => ({ ...prev, sleeveText: text }));
  }, []);

  const setCity = useCallback((city) => {
    setState((prev) => ({ ...prev, city }));
  }, []);

  const totals = useMemo(() => {
    const totalBoxes = state.items.reduce((sum, item) => sum + item.boxes, 0);
    const totalCups = totalBoxes * CUPS_PER_BOX;
    const cupsSubtotal = state.items.reduce(
      (sum, item) => sum + item.boxes * item.pricePerBox,
      0
    );
    const sleevesCost =
      state.sleeveEnabled && totalCups > 0
        ? Math.round(totalCups * SLEEVE_PRICE_PER_CUP)
        : 0;
    const grandTotal = cupsSubtotal + sleevesCost;
    return { totalBoxes, totalCups, cupsSubtotal, sleevesCost, grandTotal };
  }, [state.items, state.sleeveEnabled]);

  const value = useMemo(
    () => ({
      items: state.items,
      sleeveEnabled: state.sleeveEnabled,
      sleeveText: state.sleeveText,
      city: state.city,
      totals,
      isDrawerOpen,
      openDrawer: () => setIsDrawerOpen(true),
      closeDrawer: () => setIsDrawerOpen(false),
      addItem,
      updateBoxes,
      removeItem,
      setSleeveEnabled,
      setSleeveText,
      setCity,
    }),
    [
      state,
      totals,
      isDrawerOpen,
      addItem,
      updateBoxes,
      removeItem,
      setSleeveEnabled,
      setSleeveText,
      setCity,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
