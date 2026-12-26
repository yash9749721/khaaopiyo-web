import { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import {
  GripVertical,
  Image as ImageIcon,
  Trash2,
  LogOut,
  Plus,
  Loader2,
  Sparkles,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  TouchSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { auth, isFirebaseConfigured } from '../lib/firebase';
import {
  subscribeProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  batchReorderProducts,
  seedDefaultProducts,
} from '../lib/productsService';
import { CATEGORY_SHORT_LABELS } from '../data/constants';
import AdminProductDrawer from '../components/AdminProductDrawer';

function SortableProductRow({
  product,
  isSelected,
  dragDisabled,
  onEdit,
  onDelete,
  onQuickUpdate,
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: product.id, disabled: dragDisabled });

  const [priceDraft, setPriceDraft] = useState(String(product.pricePerBox));
  const [moqDraft, setMoqDraft] = useState(String(product.moq));

  useEffect(() => {
    setPriceDraft(String(product.pricePerBox));
  }, [product.pricePerBox]);

  useEffect(() => {
    setMoqDraft(String(product.moq));
  }, [product.moq]);

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const photoCount = (product.media || []).filter((m) => m.type !== 'video').length;
  const videoCount = (product.media || []).filter((m) => m.type === 'video').length;
  const coverMedia = product.media?.[0];
  const mediaSummary = [
    photoCount > 0 ? `${photoCount} ${photoCount === 1 ? 'photo' : 'photos'}` : null,
    videoCount > 0 ? `${videoCount} ${videoCount === 1 ? 'video' : 'videos'}` : null,
  ]
    .filter(Boolean)
    .join(', ') || 'No media';

  const commitPrice = () => {
    const num = Number(priceDraft);
    if (Number.isFinite(num) && num >= 0 && num !== product.pricePerBox) {
      onQuickUpdate(product.id, { pricePerBox: num });
    } else {
      setPriceDraft(String(product.pricePerBox));
    }
  };

  const commitMoq = () => {
    const num = Math.max(1, Number(moqDraft) || 1);
    if (num !== product.moq) {
      onQuickUpdate(product.id, { moq: num });
    } else {
      setMoqDraft(String(product.moq));
    }
  };

  return (
    <article
      ref={setNodeRef}
      style={style}
      className={`bg-pure-white border rounded-lg p-md flex flex-wrap items-center justify-between gap-md transition-opacity duration-state-change ${
        isSelected ? 'border-terracotta-orange' : 'border-warm-oat-border'
      } ${!product.inStock ? 'opacity-75' : ''} ${
        isDragging ? 'opacity-60 z-20 relative' : ''
      }`}
    >
      <div className="flex items-center gap-md min-w-0">
        <button
          type="button"
          disabled={dragDisabled}
          aria-label={`Drag ${product.name} to reorder`}
          title={dragDisabled ? 'Switch to All Items to reorder' : 'Drag to reorder'}
          {...attributes}
          {...listeners}
          className={`touch-none shrink-0 text-cocoa-gray hover:text-espresso-brown ${
            dragDisabled
              ? 'opacity-30 cursor-not-allowed'
              : 'cursor-grab active:cursor-grabbing'
          }`}
        >
          <GripVertical className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="flex flex-col items-center gap-xs shrink-0">
          {coverMedia?.type === 'video' ? (
            <video
              src={coverMedia.url}
              muted
              playsInline
              preload="metadata"
              className="w-14 h-14 rounded-md object-cover border border-warm-oat-border"
            />
          ) : (
            <img
              src={coverMedia?.url || '/images/cup-shahi-kesar.jpg'}
              alt={product.name}
              className="w-14 h-14 rounded-md object-cover border border-warm-oat-border bg-ivory-cream"
            />
          )}
          <span className="font-body text-label-sm text-cocoa-gray whitespace-nowrap">
            {mediaSummary}
          </span>
        </div>

        <div className="flex flex-col gap-xs min-w-0">
          <h2 className="font-headline text-title-md text-espresso-brown">
            {product.name}
          </h2>
          <div className="flex flex-wrap items-center gap-xs">
            <span
              className={`font-body text-label-sm px-sm py-0.5 rounded-full ${
                product.category === 'desi'
                  ? 'bg-terracotta-tint text-terracotta-hover'
                  : 'bg-ivory-cream border border-warm-oat-border text-espresso-brown'
              }`}
            >
              {CATEGORY_SHORT_LABELS[product.category] || 'Desi Line'}
            </span>
            <span className="font-body text-label-sm bg-ivory-cream border border-warm-oat-border text-espresso-brown px-sm py-0.5 rounded-full tabular-nums">
              {product.capacityMl}ml
            </span>
          </div>
        </div>
      </div>

      {/* Inline Quick-Edits */}
      <div className="flex flex-wrap items-center gap-md ml-auto">
        <label className="flex flex-col gap-xs">
          <span className="font-body text-label-sm text-cocoa-gray">
            Price/Box (₹)
          </span>
          <input
            type="number"
            min="0"
            step="10"
            value={priceDraft}
            onChange={(e) => setPriceDraft(e.target.value)}
            onBlur={commitPrice}
            onKeyDown={(e) => {
              if (e.key === 'Enter') e.currentTarget.blur();
            }}
            className="w-24 rounded-md bg-ivory-cream border border-warm-oat-border px-sm py-xs text-body-md text-espresso-brown tabular-nums focus:border-terracotta-orange focus:ring-1 focus:ring-terracotta-orange"
          />
        </label>

        <label className="flex flex-col gap-xs">
          <span className="font-body text-label-sm text-cocoa-gray">
            MOQ (Boxes)
          </span>
          <input
            type="number"
            min="1"
            value={moqDraft}
            onChange={(e) => setMoqDraft(e.target.value)}
            onBlur={commitMoq}
            onKeyDown={(e) => {
              if (e.key === 'Enter') e.currentTarget.blur();
            }}
            className="w-20 rounded-md bg-ivory-cream border border-warm-oat-border px-sm py-xs text-body-md text-espresso-brown tabular-nums focus:border-terracotta-orange focus:ring-1 focus:ring-terracotta-orange"
          />
        </label>

        <label className="flex flex-col items-center gap-xs cursor-pointer">
          <span
            className={`font-body text-label-sm ${
              product.inStock ? 'text-espresso-brown' : 'text-cocoa-gray'
            }`}
          >
            {product.inStock ? 'In Stock' : 'Hidden'}
          </span>
          <input
            type="checkbox"
            checked={product.inStock}
            onChange={(e) =>
              onQuickUpdate(product.id, { inStock: e.target.checked })
            }
            className="sr-only peer"
          />
          <span className="relative w-10 h-5 bg-warm-oat-border rounded-full peer peer-checked:bg-terracotta-orange transition-colors duration-state-change after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-pure-white after:rounded-full after:h-4 after:w-4 after:transition-transform after:duration-state-change peer-checked:after:translate-x-5" />
        </label>

        <div className="flex items-center gap-xs">
          <button
            type="button"
            aria-label={`Edit ${product.name}`}
            onClick={() => onEdit(product)}
            className="w-9 h-9 rounded-full bg-ivory-cream border border-warm-oat-border hover:border-espresso-brown text-espresso-brown flex items-center justify-center transition-colors duration-state-change"
          >
            <ImageIcon className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={`Delete ${product.name}`}
            onClick={() => onDelete(product)}
            className="w-9 h-9 rounded-full bg-ivory-cream border border-warm-oat-border hover:border-espresso-brown text-cocoa-gray hover:text-espresso-brown flex items-center justify-center transition-colors duration-state-change"
          >
            <Trash2 className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

const ADMIN_TABS = [
  { id: 'all', label: 'All Items' },
  { id: 'desi', label: 'Desi Line' },
  { id: 'cafe', label: 'Premium Line' },
  { id: 'hidden', label: 'Hidden' },
];

export default function AdminPage() {
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(!isFirebaseConfigured);

  // Login form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  // Inventory state
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
  const [statusMessage, setStatusMessage] = useState('');
  const [seeding, setSeeding] = useState(false);

  // Drawer state
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 140, tolerance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) return;
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!user || !isFirebaseConfigured) return;
    setLoadingProducts(true);
    const unsub = subscribeProducts(
      (items) => {
        setProducts(items);
        setLoadingProducts(false);
      },
      (err) => {
        showStatus(err?.message || 'Error syncing Firestore products.');
        setLoadingProducts(false);
      },
      { includeHidden: true }
    );
    return () => unsub();
  }, [user]);

  const showStatus = (msg) => {
    setStatusMessage(msg);
    setTimeout(() => {
      setStatusMessage((cur) => (cur === msg ? '' : cur));
    }, 2400);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setSigningIn(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (err) {
      setAuthError(
        err?.code === 'auth/invalid-credential'
          ? 'Invalid email or password. Please check your Firebase Auth credentials.'
          : err?.message || 'Could not sign in.'
      );
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    if (!auth) return;
    await signOut(auth);
    setDrawerOpen(false);
    setEditingProduct(null);
  };

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (activeTab === 'all') return true;
      if (activeTab === 'hidden') return p.inStock === false;
      return p.category === activeTab;
    });
  }, [products, activeTab]);

  const handleDragEnd = async (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id || activeTab !== 'all') return;

    const oldIndex = products.findIndex((p) => p.id === active.id);
    const newIndex = products.findIndex((p) => p.id === over.id);
    if (oldIndex < 0 || newIndex < 0) return;

    const reordered = arrayMove(products, oldIndex, newIndex);
    setProducts(reordered);

    try {
      await batchReorderProducts(reordered);
      showStatus('Catalog order updated live.');
    } catch (err) {
      showStatus(err?.message || 'Failed to save new order.');
    }
  };

  const handleQuickUpdate = async (id, partial) => {
    try {
      await updateProduct(id, partial);
      showStatus('Saved to Firestore.');
    } catch (err) {
      showStatus(err?.message || 'Quick-edit failed.');
    }
  };

  const handleDeleteProduct = async (product) => {
    const ok = window.confirm(`Delete "${product.name}" from the catalog?`);
    if (!ok) return;
    try {
      await deleteProduct(product.id);
      if (editingProduct?.id === product.id) {
        setDrawerOpen(false);
        setEditingProduct(null);
      }
      showStatus(`Deleted ${product.name}.`);
    } catch (err) {
      showStatus(err?.message || 'Could not delete product.');
    }
  };

  const handleSaveDrawer = async (payload) => {
    if (editingProduct) {
      await updateProduct(editingProduct.id, payload);
      showStatus(`Updated ${payload.name}.`);
    } else {
      await createProduct({ ...payload, inStock: true });
      showStatus(`Added ${payload.name}.`);
    }
  };

  const handleSeedDefaults = async () => {
    setSeeding(true);
    try {
      await seedDefaultProducts();
      showStatus('Seeded all 8 default flavors!');
    } catch (err) {
      showStatus(err?.message || 'Failed to seed default flavors.');
    } finally {
      setSeeding(false);
    }
  };

  // Unconfigured Firebase guide screen
  if (!isFirebaseConfigured) {
    return (
      <div className="min-h-screen bg-ivory-cream text-espresso-brown flex items-center justify-center p-lg">
        <div className="max-w-lg w-full bg-pure-white border border-warm-oat-border rounded-lg p-xl flex flex-col gap-md">
          <h1 className="font-headline text-headline-md text-espresso-brown">
            KHAAOPIYO Admin Setup
          </h1>
          <p className="font-body text-body-md text-cocoa-gray">
            Firebase credentials are not configured yet. Create a{' '}
            <code className="bg-ivory-cream px-1.5 py-0.5 rounded border border-warm-oat-border">
              .env.local
            </code>{' '}
            file using <code className="bg-ivory-cream px-1.5 py-0.5 rounded border border-warm-oat-border">.env.example</code> and restart the dev server to enable Auth, live Firestore editing, and Cloudinary uploads.
          </p>
          <ul className="font-body text-label-sm text-cocoa-gray bg-ivory-cream border border-warm-oat-border rounded-md p-md space-y-1">
            <li>• VITE_FIREBASE_API_KEY</li>
            <li>• VITE_FIREBASE_AUTH_DOMAIN</li>
            <li>• VITE_FIREBASE_PROJECT_ID</li>
            <li>• VITE_FIREBASE_STORAGE_BUCKET</li>
            <li>• VITE_FIREBASE_MESSAGING_SENDER_ID</li>
            <li>• VITE_FIREBASE_APP_ID</li>
            <li>• VITE_CLOUDINARY_CLOUD_NAME</li>
            <li>• VITE_CLOUDINARY_UPLOAD_PRESET</li>
            <li>• VITE_WHATSAPP_NUMBER</li>
          </ul>
          <div className="pt-xs">
            <Link
              to="/"
              className="inline-flex items-center gap-xs rounded-full bg-terracotta-orange hover:bg-terracotta-hover text-on-primary px-lg py-sm font-body text-label-lg transition-colors duration-state-change"
            >
              Back to Storefront
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Checking Auth state
  if (!authReady) {
    return (
      <div className="min-h-screen bg-ivory-cream flex items-center justify-center">
        <Loader2 className="w-6 h-6 text-terracotta-orange animate-spin" aria-hidden="true" />
      </div>
    );
  }

  // Signed-out Login Card
  if (!user) {
    return (
      <div className="min-h-screen bg-ivory-cream text-espresso-brown flex flex-col items-center justify-center p-lg">
        <div className="max-w-md w-full bg-pure-white border border-warm-oat-border rounded-lg p-xl flex flex-col gap-lg">
          <div className="flex flex-col gap-xs items-center text-center">
            <img
              src="/images/logo-mark.png"
              alt="KHAAOPIYO logo"
              className="w-20 h-20 object-contain mb-xs"
            />
            <span className="font-headline text-headline-md text-espresso-brown tracking-tight">
              KHAAOPIYO
            </span>
            <span className="font-body text-label-sm text-terracotta-hover">
              Private Admin Dashboard
            </span>
            <p className="font-body text-body-md text-cocoa-gray mt-xs">
              Sign in with your Firebase Email/Password account to manage cups, pricing, and catalog order.
            </p>
          </div>

          {authError && (
            <div className="flex items-start gap-sm rounded-md bg-terracotta-tint border border-terracotta-orange/40 p-sm text-espresso-brown font-body text-label-sm">
              <AlertCircle className="w-4 h-4 text-terracotta-hover shrink-0 mt-0.5" aria-hidden="true" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="flex flex-col gap-md">
            <label className="flex flex-col gap-xs">
              <span className="font-body text-label-lg text-espresso-brown">
                Email
              </span>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@khaaopiyo.in"
                className="w-full rounded-md bg-ivory-cream border border-warm-oat-border px-md py-sm text-body-md text-espresso-brown focus:border-terracotta-orange focus:ring-1 focus:ring-terracotta-orange"
              />
            </label>

            <label className="flex flex-col gap-xs">
              <span className="font-body text-label-lg text-espresso-brown">
                Password
              </span>
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-md bg-ivory-cream border border-warm-oat-border px-md py-sm text-body-md text-espresso-brown focus:border-terracotta-orange focus:ring-1 focus:ring-terracotta-orange"
              />
            </label>

            <button
              type="submit"
              disabled={signingIn}
              className="mt-xs w-full inline-flex items-center justify-center gap-xs rounded-full bg-terracotta-orange hover:bg-terracotta-hover text-on-primary px-lg py-md font-body text-label-lg transition-colors duration-state-change disabled:opacity-60"
            >
              {signingIn && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
              <span>{signingIn ? 'Signing In…' : 'Sign In'}</span>
            </button>
          </form>

          <Link
            to="/"
            className="text-center font-body text-label-sm text-cocoa-gray hover:text-espresso-brown"
          >
            ← Back to Storefront
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-ivory-cream text-espresso-brown">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-pure-white border-b border-warm-oat-border">
        <div className="max-w-[1440px] mx-auto px-lg py-md flex flex-wrap items-center justify-between gap-md">
          <div className="flex items-center gap-md shrink-0">
            <div className="inline-flex items-center gap-sm">
              <img
                src="/images/logo-mark.png"
                alt="KHAAOPIYO logo"
                className="w-9 h-9 object-contain shrink-0"
              />
              <span className="font-headline text-headline-md text-espresso-brown">
                KHAAOPIYO Admin
              </span>
            </div>
            <Link
              to="/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 font-body text-label-sm text-cocoa-gray hover:text-espresso-brown"
            >
              <span>View Storefront</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Filter Tabs */}
          <nav
            role="tablist"
            aria-label="Inventory filter"
            className="flex flex-wrap items-center gap-xs"
          >
            {ADMIN_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-full px-md py-xs font-body text-label-lg transition-colors duration-state-change ${
                    active
                      ? 'bg-terracotta-orange text-on-primary'
                      : 'bg-ivory-cream border border-warm-oat-border text-espresso-brown hover:border-espresso-brown'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-sm shrink-0">
            <button
              type="button"
              onClick={() => {
                setEditingProduct(null);
                setDrawerOpen(true);
              }}
              className="inline-flex items-center justify-center gap-xs rounded-full bg-terracotta-orange hover:bg-terracotta-hover text-on-primary px-lg py-sm font-body text-label-lg transition-colors duration-state-change"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Add New Item</span>
            </button>

            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center justify-center gap-xs rounded-full bg-pure-white border border-warm-oat-border hover:border-espresso-brown text-espresso-brown px-md py-sm font-body text-label-lg transition-colors duration-state-change"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <div
        className={`flex-1 max-w-[1440px] w-full mx-auto grid grid-cols-1 ${
          drawerOpen ? 'lg:grid-cols-12' : ''
        }`}
      >
        {/* Product List Pane */}
        <main
          className={`${
            drawerOpen ? 'lg:col-span-7 xl:col-span-8' : ''
          } p-lg md:p-xl flex flex-col gap-md`}
        >
          <div className="flex flex-wrap items-center justify-between gap-md">
            <div>
              <h1 className="font-headline text-title-lg text-espresso-brown">
                Storefront Catalog Order
              </h1>
              <p className="font-body text-label-sm text-cocoa-gray">
                {activeTab === 'all'
                  ? 'Drag rows by the 6-dot handle to reorder storefront display live. Edit prices & MOQ inline.'
                  : 'Switch to All Items to drag and reorder the storefront sequence.'}
              </p>
            </div>
            <div className="flex items-center gap-md">
              {statusMessage && (
                <span className="font-body text-label-sm bg-terracotta-tint text-terracotta-hover px-md py-xs rounded-full">
                  {statusMessage}
                </span>
              )}
              <span className="font-body text-label-sm text-cocoa-gray tabular-nums">
                {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'item' : 'items'}
              </span>
            </div>
          </div>

          {loadingProducts ? (
            <div className="flex items-center justify-center py-2xl">
              <Loader2 className="w-6 h-6 text-terracotta-orange animate-spin" aria-hidden="true" />
            </div>
          ) : products.length === 0 ? (
            <div className="bg-pure-white border border-warm-oat-border rounded-lg p-2xl text-center flex flex-col items-center gap-md">
              <h2 className="font-headline text-headline-md text-espresso-brown">
                Your Firestore catalog is empty
              </h2>
              <p className="font-body text-body-md text-cocoa-gray max-w-md">
                Populate all 8 default KHAAOPIYO flavors (4 Desi Volume Line + 4 Premium Cafe Line) in one click, or add a custom item manually.
              </p>
              <button
                type="button"
                disabled={seeding}
                onClick={handleSeedDefaults}
                className="inline-flex items-center gap-sm rounded-full bg-terracotta-orange hover:bg-terracotta-hover text-on-primary px-xl py-md font-body text-label-lg transition-colors duration-state-change disabled:opacity-60"
              >
                {seeding ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{seeding ? 'Seeding…' : 'Seed Default 8 Flavors'}</span>
              </button>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="bg-pure-white border border-warm-oat-border rounded-lg p-xl text-center">
              <p className="font-body text-body-md text-cocoa-gray">
                No products match this filter.
              </p>
            </div>
          ) : (
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={filteredProducts.map((p) => p.id)}
                strategy={verticalListSortingStrategy}
              >
                <div className="flex flex-col gap-sm">
                  {filteredProducts.map((product) => (
                    <SortableProductRow
                      key={product.id}
                      product={product}
                      isSelected={drawerOpen && editingProduct?.id === product.id}
                      dragDisabled={activeTab !== 'all'}
                      onEdit={(item) => {
                        setEditingProduct(item);
                        setDrawerOpen(true);
                      }}
                      onDelete={handleDeleteProduct}
                      onQuickUpdate={handleQuickUpdate}
                    />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          )}
        </main>

        {/* Right Slide-Over Add / Edit Drawer */}
        <AdminProductDrawer
          isOpen={drawerOpen}
          product={editingProduct}
          onClose={() => {
            setDrawerOpen(false);
            setEditingProduct(null);
          }}
          onSave={handleSaveDrawer}
        />
      </div>
    </div>
  );
}
