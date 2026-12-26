import { useNativeDialog } from '../../hooks/useNativeDialog';

/**
 * Accessible native `<dialog>` confirmation modal replacing `window.confirm()`.
 */
export default function ConfirmDialog({
  isOpen,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  onConfirm,
  onCancel,
}) {
  const { dialogRef, pointerHandlers } = useNativeDialog(isOpen);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="confirm-dialog-title"
      onClose={onCancel}
      {...pointerHandlers}
      className="bg-pure-white border border-warm-oat-border rounded-lg max-w-md w-[calc(100%-2rem)] p-lg text-espresso-brown m-auto"
    >
      <div className="flex flex-col gap-md">
        <div className="flex flex-col gap-xs">
          <h1
            id="confirm-dialog-title"
            className="font-headline text-headline-md text-espresso-brown"
          >
            {title}
          </h1>
          {description && (
            <p className="font-body text-body-md text-cocoa-gray">
              {description}
            </p>
          )}
        </div>

        <div className="flex items-center justify-end gap-sm pt-xs">
          <button
            type="button"
            autoFocus
            onClick={() => dialogRef.current?.close()}
            className="rounded-full bg-pure-white border border-warm-oat-border hover:border-espresso-brown text-espresso-brown px-lg py-sm font-body text-label-lg transition-colors duration-state-change"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              dialogRef.current?.close();
            }}
            className="rounded-full bg-terracotta-orange hover:bg-terracotta-hover text-on-primary px-lg py-sm font-body text-label-lg transition-colors duration-state-change"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  );
}
