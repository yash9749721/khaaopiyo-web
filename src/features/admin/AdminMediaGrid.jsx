import { GripVertical, Video, X } from 'lucide-react';
import { DndContext, closestCenter } from '@dnd-kit/core';
import {
  SortableContext,
  arrayMove,
  rectSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useSortableSensors } from '../../hooks/useSortableSensors';

function SortableMediaThumb({ id, item, index, onRemove }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = { transform: CSS.Transform.toString(transform), transition };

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

export default function AdminMediaGrid({ items, onReorder, onRemove }) {
  const sensors = useSortableSensors({ distance: 5, touchDelay: 120 });

  if (items.length === 0) return null;

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = items.findIndex((item) => item.uid === active.id);
    const newIndex = items.findIndex((item) => item.uid === over.id);
    if (oldIndex < 0 || newIndex < 0) return;
    onReorder(arrayMove(items, oldIndex, newIndex));
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={items.map((item) => item.uid)}
        strategy={rectSortingStrategy}
      >
        <div className="grid grid-cols-2 gap-sm">
          {items.map((item, idx) => (
            <SortableMediaThumb
              key={item.uid}
              id={item.uid}
              item={item}
              index={idx}
              onRemove={onRemove}
            />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}
