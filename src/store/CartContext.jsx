import {
  createContext,
  useContext,
  useReducer,
  useMemo,
  useCallback,
  useEffect,
  useState,
} from 'react';
import { BRAND } from '../constants/catalog';
import { calculateCartTotals } from '../api/whatsappApi';
import { readStorageJson, writeStorageJson } from '../utils/storage';

const CartContext = createContext(null);
const STORAGE_KEY = 'khaaopiyo_bulk_cart_v1';

const DEFAULT_CART_STATE = {
  items: [],
  sleeveEnabled: false,
  sleeveText: '',
  city: '',
};

function loadInitialCartState() {
  const parsed = readStorageJson(STORAGE_KEY, null);
  if (!parsed || typeof parsed !== 'object') return DEFAULT_CART_STATE;

  return {
    items: Array.isArray(parsed.items) ? parsed.items : [],
    sleeveEnabled: Boolean(parsed.sleeveEnabled),
    sleeveText: typeof parsed.sleeveText === 'string' ? parsed.sleeveText : '',
    city: typeof parsed.city === 'string' ? parsed.city : '',
  };
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, boxes } = action.payload;
      const moq = Math.max(1, Number(product.moq) || 1);
      const qtyToAdd = Math.max(moq, Number(boxes) || moq);
      const cover =
        product.media?.find((m) => m.type === 'image')?.url ||
        product.media?.[0]?.url ||
        BRAND.fallbackProductImageUrl;

      const existingIndex = state.items.findIndex((i) => i.id === product.id);
      if (existingIndex >= 0) {
        const nextItems = [...state.items];
        nextItems[existingIndex] = {
          ...nextItems[existingIndex],
          name: product.name,
          capacityMl: product.capacityMl,
          pricePerBox: product.pricePerBox,
          moq,
          image: cover,
          boxes: Math.max(moq, nextItems[existingIndex].boxes + qtyToAdd),
        };
        return { ...state, items: nextItems };
      }

      return {
        ...state,
        items: [
          ...state.items,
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
    }

    case 'UPDATE_BOXES': {
      const { id, nextBoxes } = action.payload;
      return {
        ...state,
        items: state.items.map((item) => {
          if (item.id !== id) return item;
          return {
            ...item,
            boxes: Math.max(item.moq, Number(nextBoxes) || item.moq),
          };
        }),
      };
    }

    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };

    case 'CLEAR_CART':
      return { ...state, items: [] };

    case 'SET_SLEEVE_ENABLED':
      return { ...state, sleeveEnabled: Boolean(action.payload) };

    case 'SET_SLEEVE_TEXT':
      return { ...state, sleeveText: String(action.payload || '') };

    case 'SET_CITY':
      return { ...state, city: String(action.payload || '') };

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, loadInitialCartState);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    writeStorageJson(STORAGE_KEY, state);
  }, [state]);

  const addItem = useCallback((product, boxes) => {
    dispatch({ type: 'ADD_ITEM', payload: { product, boxes } });
  }, []);

  const updateBoxes = useCallback((id, nextBoxes) => {
    dispatch({ type: 'UPDATE_BOXES', payload: { id, nextBoxes } });
  }, []);

  const removeItem = useCallback((id) => {
    dispatch({ type: 'REMOVE_ITEM', payload: id });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' });
  }, []);

  const setSleeveEnabled = useCallback((enabled) => {
    dispatch({ type: 'SET_SLEEVE_ENABLED', payload: enabled });
  }, []);

  const setSleeveText = useCallback((text) => {
    dispatch({ type: 'SET_SLEEVE_TEXT', payload: text });
  }, []);

  const setCity = useCallback((city) => {
    dispatch({ type: 'SET_CITY', payload: city });
  }, []);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const totals = useMemo(
    () => calculateCartTotals(state.items, state.sleeveEnabled),
    [state.items, state.sleeveEnabled]
  );

  const value = useMemo(
    () => ({
      items: state.items,
      sleeveEnabled: state.sleeveEnabled,
      sleeveText: state.sleeveText,
      city: state.city,
      totals,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      addItem,
      updateBoxes,
      removeItem,
      clearCart,
      setSleeveEnabled,
      setSleeveText,
      setCity,
    }),
    [
      state,
      totals,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      addItem,
      updateBoxes,
      removeItem,
      clearCart,
      setSleeveEnabled,
      setSleeveText,
      setCity,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider.');
  return ctx;
}
