import { useEffect, useMemo, useState } from 'react';
import { Loader2, Sparkles } from 'lucide-react';
import { DndContext, closestCenter } from '@dnd-kit/core';
import {
  SortableContext,
  arrayMove,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { isFirebaseConfigured } from '../config/env';
import {
  batchReorderProducts,
  createProduct,
  deleteProduct,
  seedDefaultProducts,
  updateProduct,
} from '../api';
import { useToast } from '../store';
import { useAuth } from '../store/AuthContext';
import { useProductsSubscription } from '../hooks';
import { useSortableSensors } from '../hooks/useSortableSensors';
import {
  AdminRowSkeleton,
  AlertBanner,
  ConfirmDialog,
  EmptyState,
  LoadingSpinner,
} from '../components/ui';
import AdminSetupCard from '../features/admin/AdminSetupCard';
import AdminLoginCard from '../features/admin/AdminLoginCard';
import AdminHeader from '../features/admin/AdminHeader';
import AdminProductRow from '../features/admin/AdminProductRow';
import AdminProductDrawer from '../features/admin/AdminProductDrawer';

export default function AdminPage() {
  const { user, authReady, signOut } = useAuth();
  const { showToast } = useToast();
  const sensors = useSortableSensors();

  const {
    products,
    setProducts,
    loading: loadingProducts,
    error: productsError,
  } = useProductsSubscription({
    enabled: Boolean(user && isFirebaseConfigured),
    includeHidden: true,
    allowPreviewFallback: false,
  });

  const [activeTab, setActiveTab] = useState('all');
  const [seeding, setSeeding] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);

  // Prevent search engines from indexing the private admin dashboard
  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'KHAAOPIYO ∞ Admin Dashboard';
    const robotsMeta = document.querySelector('meta[name="robots"]');
    const prevRobots = robotsMeta?.getAttribute('content');
    robotsMeta?.setAttribute('content', 'noindex, nofollow');
    return () => {
      document.title = prevTitle;
      if (robotsMeta && prevRobots) {
        robotsMeta.setAttribute('content', prevRobots);
      }
    };
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      if (activeTab === 'all') return true;
      if (activeTab === 'hidden') return item.inStock === false;
      return item.category === activeTab;
    });
  }, [products, activeTab]);

  if (!isFirebaseConfigured) {
    return <AdminSetupCard />;
  }

  if (!authReady) {
    return <LoadingSpinner label="Checking admin session…" fullScreen />;
  }

  if (!user) {
    return <AdminLoginCard />;
  }

  const handleSignOut = async () => {
    try {
      await signOut();
      setDrawerOpen(false);
      setEditingProduct(null);
    } catch (error) {
      showToast({ type: 'error', message: error?.message || 'Sign out failed.' });
    }
  };

  const handleDragEnd = async (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id || activeTab !== 'all') return;

    const oldIndex = products.findIndex((p) => p.id === active.id);
    const newIndex = products.findIndex((p) => p.id === over.id);
    if (oldIndex < 0 || newIndex < 0) return;

    const previousOrder = products;
    const reordered = arrayMove(products, oldIndex, newIndex);
    setProducts(reordered);

    try {
      await batchReorderProducts(reordered);
      showToast({ type: 'success', message: 'Catalog order updated live.' });
    } catch (error) {
      setProducts(previousOrder);
      showToast({ type: 'error', message: error?.message || 'Could not reorder items.' });
    }
  };

  const handleQuickUpdate = async (id, partial) => {
    try {
      await updateProduct(id, partial);
      showToast({ type: 'success', message: 'Saved to Firestore.' });
    } catch (error) {
      showToast({ type: 'error', message: error?.message || 'Quick-edit failed.' });
    }
  };

  const handleConfirmDelete = async () => {
    if (!pendingDelete) return;
    const target = pendingDelete;
    try {
      await deleteProduct(target.id);
      if (editingProduct?.id === target.id) {
        setDrawerOpen(false);
        setEditingProduct(null);
      }
      showToast({ type: 'success', message: `Deleted ${target.name}.` });
    } catch (error) {
      showToast({ type: 'error', message: error?.message || 'Could not delete product.' });
    }
  };

  const handleSaveDrawer = async (payload) => {
    if (editingProduct) {
      await updateProduct(editingProduct.id, payload);
      showToast({ type: 'success', message: `Updated ${payload.name}.` });
    } else {
      await createProduct({ ...payload, inStock: true });
      showToast({ type: 'success', message: `Added ${payload.name}.` });
    }
  };

  const handleSeedDefaults = async () => {
    setSeeding(true);
    try {
      await seedDefaultProducts();
      showToast({ type: 'success', message: 'Seeded all 8 default flavors!' });
    } catch (error) {
      showToast({ type: 'error', message: error?.message || 'Could not seed flavors.' });
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative isolate overflow-x-clip bg-ivory-cream text-espresso-brown">
      {/* Warm Ambient Mesh */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-24 left-12 w-[380px] sm:w-[480px] h-[380px] sm:h-[480px] rounded-full bg-terracotta-orange/15 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[320px] sm:w-[420px] h-[320px] sm:h-[420px] rounded-full bg-kraft-paper/60 blur-3xl" />
      </div>

      <AdminHeader
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onAddNew={() => {
          setEditingProduct(null);
          setDrawerOpen(true);
        }}
        onSignOut={handleSignOut}
      />

      <div
        className={`flex-1 max-w-[1440px] w-full mx-auto grid grid-cols-1 ${
          drawerOpen ? 'lg:grid-cols-12' : ''
        }`}
      >
        <main
          className={`${
            drawerOpen ? 'lg:col-span-7 xl:col-span-8' : ''
          } p-md sm:p-lg md:p-xl flex flex-col gap-md`}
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
            <span className="font-body text-label-sm bg-pure-white/80 backdrop-blur-md border border-warm-oat-border px-md py-xs rounded-full text-espresso-brown tabular-nums shadow-sm">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
            </span>
          </div>

          <AlertBanner variant="error" message={productsError} />

          {loadingProducts ? (
            <AdminRowSkeleton count={5} />
          ) : products.length === 0 ? (
            <EmptyState
              icon={Sparkles}
              title="Your Firestore catalog is empty"
              description="Populate all 8 default KHAAOPIYO flavors (4 Desi Volume Line + 4 Premium Cafe Line) in one click, or add a custom item manually."
              className="p-2xl"
              action={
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
              }
            />
          ) : filteredProducts.length === 0 ? (
            <EmptyState description="No products match this filter." />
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
                    <AdminProductRow
                      key={product.id}
                      product={product}
                      isSelected={drawerOpen && editingProduct?.id === product.id}
                      dragDisabled={activeTab !== 'all'}
                      onEdit={(item) => {
                        setEditingProduct(item);
                        setDrawerOpen(true);
                      }}
                      onRequestDelete={setPendingDelete}
                      onQuickUpdate={handleQuickUpdate}
                    />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          )}
        </main>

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

      <ConfirmDialog
        isOpen={Boolean(pendingDelete)}
        title="Delete product?"
        description={
          pendingDelete
            ? `Remove "${pendingDelete.name}" permanently from the Firestore catalog?`
            : ''
        }
        confirmLabel="Delete"
        onConfirm={handleConfirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}
