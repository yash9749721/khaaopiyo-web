import { useState, useEffect, useId } from 'react';
import {
  X,
  CloudUpload,
  GripVertical,
  Video,
  Loader2,
  AlertCircle,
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
  rectSortingStrategy,
  sortableKeyboardCoordinates,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { uploadToCloudinary } from '../lib/cloudinary';
import { isCloudinaryConfigured } from '../lib/firebase';

function SortableMediaThumb({ id, item, index, onRemove }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`relative rounded-md bg-ivory-cream overflow-hidden ${
        index === 0
          ? 'border-2 border-terracotta-orange'
          : 'border border-warm-oat-border'
      } ${isDragging ? 'opacity-60 z-20' : ''}`}
    >
      {item.type === 'video' ? (
        <div className="relative w-full h-24 bg-espresso-brown/10">
          <video
            src={item.url}
            muted
            playsInline
            preload="metadata"
            className="w-full h-24 object-cover"
          />
          <span className="absolute bottom-1.5 left-1.5 inline-flex items-center gap-1 rounded-full bg-espresso-brown/90 text-on-primary px-sm py-0.5 font-body text-label-sm">
            <Video className="w-3 h-3" aria-hidden="true" />
            <span>{index === 0 ? 'Cover Video' : 'Video'}</span>
          </span>
        </div>
      ) : (
        <>
          <img
            src={item.url}
            alt={index === 0 ? 'Cover photo' : `Media item ${index + 1}`}
            className="w-full h-24 object-cover"
          />
          {index === 0 && (
            <span className="absolute bottom-1.5 left-1.5 rounded-full bg-terracotta-tint text-terracotta-hover border border-warm-oat-border px-sm py-0.5 font-body text-label-sm">
              Cover
            </span>
          )}
        </>
      )}

      <button
        type="button"
        aria-label={`Drag media item ${index + 1} to reorder`}
        {...attributes}
        {...listeners}
        className="touch-none absolute top-1.5 left-1.5 w-6 h-6 rounded-full bg-pure-white/95 border border-warm-oat-border text-espresso-brown flex items-center justify-center cursor-grab active:cursor-grabbing"
      >
        <GripVertical className="w-3.5 h-3.5" aria-hidden="true" />
      </button>

      <button
        type="button"
        aria-label={`Remove media item ${index + 1}`}
        onClick={() => onRemove(id)}
        className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-pure-white/95 border border-warm-oat-border hover:border-espresso-brown text-espresso-brown flex items-center justify-center"
      >
        <X className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}

function makeMediaItems(list = []) {
  return list.map((m, idx) => ({
    uid: `media-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 7)}`,
    type: m.type === 'video' ? 'video' : 'image',
    url: m.url,
  }));
}

export default function AdminProductDrawer({
  isOpen,
  product,
  onClose,
  onSave,
}) {
  const formId = useId();
  const isEditing = Boolean(product);

  const [name, setName] = useState('');
  const [category, setCategory] = useState('desi');
  const [capacityMl, setCapacityMl] = useState('75');
  const [pricePerBox, setPricePerBox] = useState('650');
  const [moq, setMoq] = useState('2');
  const [bestFor, setBestFor] = useState('');
  const [dietaryTagsText, setDietaryTagsText] = useState('100% Eggless, Whole-Grain');
  const [description, setDescription] = useState('');
  const [mediaItems, setMediaItems] = useState([]);

  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 120, tolerance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  useEffect(() => {
    if (!isOpen) return;
    setError('');
    setUploading(false);
    setUploadProgress(0);
    if (product) {
      setName(product.name || '');
      setCategory(product.category || 'desi');
      setCapacityMl(String(product.capacityMl ?? 75));
      setPricePerBox(String(product.pricePerBox ?? 650));
      setMoq(String(product.moq ?? 2));
      setBestFor(product.bestFor || '');
      setDietaryTagsText(
        Array.isArray(product.dietaryTags) ? product.dietaryTags.join(', ') : ''
      );
      setDescription(product.description || '');
      setMediaItems(makeMediaItems(product.media || []));
    } else {
      setName('');
      setCategory('desi');
      setCapacityMl('75');
      setPricePerBox('650');
      setMoq('2');
      setBestFor('');
      setDietaryTagsText('100% Eggless, Whole-Grain');
      setDescription('');
      setMediaItems([]);
    }
  }, [isOpen, product]);

  const handleFileChange = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (!files.length) return;

    setError('');
    setUploading(true);
    setUploadProgress(0);

    try {
      const uploaded = [];
      for (let i = 0; i < files.length; i += 1) {
        const file = files[i];
        const res = await uploadToCloudinary(file, (pct) => {
          const overall = Math.round(((i + pct / 100) / files.length) * 100);
          setUploadProgress(overall);
        });
        uploaded.push({
          uid: `media-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 7)}`,
          type: res.type,
          url: res.url,
        });
      }
      setMediaItems((prev) => [...prev, ...uploaded]);
    } catch (err) {
      setError(err?.message || 'Failed to upload media to Cloudinary.');
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const handleMediaDragEnd = (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    setMediaItems((items) => {
      const oldIndex = items.findIndex((i) => i.uid === active.id);
      const newIndex = items.findIndex((i) => i.uid === over.id);
      if (oldIndex < 0 || newIndex < 0) return items;
      return arrayMove(items, oldIndex, newIndex);
    });
  };

  const handleRemoveMedia = (uid) => {
    setMediaItems((prev) => prev.filter((item) => item.uid !== uid));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Product name is required.');
      return;
    }

    setError('');
    setSaving(true);
    try {
      const dietaryTags = dietaryTagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);

      const media = mediaItems.map(({ type, url }) => ({ type, url }));

      await onSave({
        name: name.trim(),
        category,
        capacityMl: Number(capacityMl) || 75,
        pricePerBox: Number(pricePerBox) || 0,
        moq: Math.max(1, Number(moq) || 1),
        bestFor: bestFor.trim(),
        dietaryTags,
        description: description.trim(),
        media,
      });
      onClose();
    } catch (err) {
      setError(err?.message || 'Could not save product.');
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <aside
      aria-label={isEditing ? 'Edit Product' : 'Add New Product'}
      className="fixed inset-0 z-50 lg:static lg:inset-auto lg:z-auto flex justify-end lg:block lg:col-span-5 xl:col-span-4 bg-espresso-brown/30 lg:bg-transparent"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md lg:max-w-none h-full lg:h-auto lg:min-h-[calc(100vh-73px)] bg-pure-white border-l border-warm-oat-border flex flex-col justify-between overflow-y-auto">
        <div className="p-lg flex flex-col gap-md">
          <div className="flex items-center justify-between pb-md border-b border-warm-oat-border">
            <h2 className="font-headline text-headline-md text-espresso-brown">
              {isEditing ? 'Edit Item' : 'Add New Item'}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close edit panel"
              className="w-9 h-9 rounded-full bg-ivory-cream border border-warm-oat-border hover:border-espresso-brown text-espresso-brown flex items-center justify-center transition-colors duration-state-change"
            >
              <X className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>
          </div>

          {error && (
            <div className="flex items-start gap-sm rounded-md bg-terracotta-tint border border-terracotta-orange/40 p-sm text-espresso-brown font-body text-label-sm">
              <AlertCircle className="w-4 h-4 text-terracotta-hover shrink-0 mt-0.5" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <form id={formId} onSubmit={handleSubmit} className="flex flex-col gap-md">
            <label className="flex flex-col gap-xs">
              <span className="font-body text-label-lg text-espresso-brown">
                Name
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Shahi Kesar-Elaichi"
                className="w-full rounded-md bg-ivory-cream border border-warm-oat-border px-md py-sm text-body-md text-espresso-brown focus:border-terracotta-orange focus:ring-1 focus:ring-terracotta-orange"
              />
            </label>

            <div className="grid grid-cols-2 gap-md">
              <label className="flex flex-col gap-xs">
                <span className="font-body text-label-lg text-espresso-brown">
                  Category
                </span>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-md bg-ivory-cream border border-warm-oat-border px-md py-sm text-body-md text-espresso-brown focus:border-terracotta-orange focus:ring-1 focus:ring-terracotta-orange"
                >
                  <option value="desi">Desi Volume Line</option>
                  <option value="cafe">Premium Cafe Line</option>
                </select>
              </label>

              <label className="flex flex-col gap-xs">
                <span className="font-body text-label-lg text-espresso-brown">
                  Capacity (ml)
                </span>
                <input
                  type="number"
                  min="10"
                  required
                  value={capacityMl}
                  onChange={(e) => setCapacityMl(e.target.value)}
                  className="w-full rounded-md bg-ivory-cream border border-warm-oat-border px-md py-sm text-body-md text-espresso-brown tabular-nums focus:border-terracotta-orange focus:ring-1 focus:ring-terracotta-orange"
                />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-md">
              <label className="flex flex-col gap-xs">
                <span className="font-body text-label-lg text-espresso-brown">
                  Price/Box (₹)
                </span>
                <input
                  type="number"
                  min="0"
                  step="1"
                  required
                  value={pricePerBox}
                  onChange={(e) => setPricePerBox(e.target.value)}
                  className="w-full rounded-md bg-ivory-cream border border-warm-oat-border px-md py-sm text-body-md text-espresso-brown tabular-nums focus:border-terracotta-orange focus:ring-1 focus:ring-terracotta-orange"
                />
              </label>

              <label className="flex flex-col gap-xs">
                <span className="font-body text-label-lg text-espresso-brown">
                  MOQ (Boxes)
                </span>
                <input
                  type="number"
                  min="1"
                  required
                  value={moq}
                  onChange={(e) => setMoq(e.target.value)}
                  className="w-full rounded-md bg-ivory-cream border border-warm-oat-border px-md py-sm text-body-md text-espresso-brown tabular-nums focus:border-terracotta-orange focus:ring-1 focus:ring-terracotta-orange"
                />
              </label>
            </div>

            <label className="flex flex-col gap-xs">
              <span className="font-body text-label-lg text-espresso-brown">
                Best For Tag
              </span>
              <input
                type="text"
                value={bestFor}
                onChange={(e) => setBestFor(e.target.value)}
                placeholder="e.g. Wedding Shahi Chai & Cafes"
                className="w-full rounded-md bg-ivory-cream border border-warm-oat-border px-md py-sm text-body-md text-espresso-brown focus:border-terracotta-orange focus:ring-1 focus:ring-terracotta-orange"
              />
            </label>

            <label className="flex flex-col gap-xs">
              <span className="font-body text-label-lg text-espresso-brown">
                Dietary Tags (comma-separated)
              </span>
              <input
                type="text"
                value={dietaryTagsText}
                onChange={(e) => setDietaryTagsText(e.target.value)}
                placeholder="e.g. 100% Eggless, Zero-Sugar, Whole-Grain"
                className="w-full rounded-md bg-ivory-cream border border-warm-oat-border px-md py-sm text-body-md text-espresso-brown focus:border-terracotta-orange focus:ring-1 focus:ring-terracotta-orange"
              />
            </label>

            <label className="flex flex-col gap-xs">
              <span className="font-body text-label-lg text-espresso-brown">
                Description
              </span>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Short flavor and serving notes..."
                className="w-full rounded-md bg-ivory-cream border border-warm-oat-border px-md py-sm text-body-md text-espresso-brown focus:border-terracotta-orange focus:ring-1 focus:ring-terracotta-orange"
              />
            </label>

            {/* Cloudinary Multi-Media Uploader + Drag-to-Reorder Grid */}
            <div className="flex flex-col gap-sm">
              <div className="flex items-center justify-between">
                <span className="font-body text-label-lg text-espresso-brown">
                  Media Gallery
                </span>
                <span className="font-body text-label-sm text-cocoa-gray">
                  Drag ⋮⋮ to set cover
                </span>
              </div>

              <label
                className={`flex flex-col items-center justify-center gap-xs rounded-lg border border-dashed bg-ivory-cream p-md text-center transition-colors duration-state-change ${
                  uploading
                    ? 'border-terracotta-orange opacity-80 cursor-wait'
                    : 'border-kraft-border cursor-pointer hover:border-terracotta-orange'
                }`}
              >
                {uploading ? (
                  <>
                    <Loader2
                      className="w-6 h-6 text-terracotta-hover animate-spin"
                      aria-hidden="true"
                    />
                    <span className="font-body text-label-lg text-espresso-brown tabular-nums">
                      Uploading… {uploadProgress}%
                    </span>
                  </>
                ) : (
                  <>
                    <CloudUpload
                      className="w-6 h-6 text-terracotta-hover"
                      aria-hidden="true"
                    />
                    <span className="font-body text-label-lg text-espresso-brown">
                      Upload Images or Short Videos
                    </span>
                    <span className="font-body text-label-sm text-cocoa-gray">
                      {isCloudinaryConfigured
                        ? 'Direct Cloudinary upload • First item becomes cover'
                        : 'Set VITE_CLOUDINARY_* in .env.local to upload'}
                    </span>
                  </>
                )}
                <input
                  type="file"
                  multiple
                  accept="image/*,video/*"
                  disabled={uploading}
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>

              {mediaItems.length > 0 && (
                <DndContext
                  sensors={sensors}
                  collisionDetection={closestCenter}
                  onDragEnd={handleMediaDragEnd}
                >
                  <SortableContext
                    items={mediaItems.map((m) => m.uid)}
                    strategy={rectSortingStrategy}
                  >
                    <div className="grid grid-cols-2 gap-sm">
                      {mediaItems.map((item, idx) => (
                        <SortableMediaThumb
                          key={item.uid}
                          id={item.uid}
                          item={item}
                          index={idx}
                          onRemove={handleRemoveMedia}
                        />
                      ))}
                    </div>
                  </SortableContext>
                </DndContext>
              )}
            </div>
          </form>
        </div>

        {/* Bottom Sticky Actions */}
        <div className="px-lg py-md border-t border-warm-oat-border bg-pure-white flex items-center justify-end gap-sm sticky bottom-0">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-pure-white border border-warm-oat-border hover:border-espresso-brown text-espresso-brown px-lg py-sm font-body text-label-lg transition-colors duration-state-change"
          >
            Cancel
          </button>

          <button
            type="submit"
            form={formId}
            disabled={saving || uploading}
            className="inline-flex items-center gap-xs rounded-full bg-terracotta-orange hover:bg-terracotta-hover text-on-primary px-lg py-sm font-body text-label-lg transition-colors duration-state-change disabled:opacity-50"
          >
            {saving && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
            <span>{saving ? 'Saving…' : isEditing ? 'Save Changes' : 'Add Product'}</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
