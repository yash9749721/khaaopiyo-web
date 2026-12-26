import { useEffect, useRef, useCallback } from 'react';

/**
 * Manage a native `<dialog>` element opened via `showModal()` with reliable
 * pointer-based light-dismiss fallback for browsers without `closedby="any"`.
 * @param {boolean} isOpen
 * @returns {{ dialogRef: React.RefObject<HTMLDialogElement>, close: () => void, pointerHandlers: { onPointerDown: Function, onPointerUp: Function } }}
 */
export function useNativeDialog(isOpen) {
  const dialogRef = useRef(null);
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const close = useCallback(() => {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
  }, []);

  const isOutsideDialog = useCallback((event, dialog) => {
    const rect = dialog.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  }, []);

  const onPointerDown = useCallback(
    (event) => {
      const dialog = dialogRef.current;
      if (!dialog) return;
      pressedOutsideRef.current = isOutsideDialog(event, dialog);
    },
    [isOutsideDialog]
  );

  const onPointerUp = useCallback(
    (event) => {
      const dialog = dialogRef.current;
      if (!dialog) return;
      if (pressedOutsideRef.current && isOutsideDialog(event, dialog)) {
        dialog.close();
      }
      pressedOutsideRef.current = false;
    },
    [isOutsideDialog]
  );

  return {
    dialogRef,
    close,
    pointerHandlers: { onPointerDown, onPointerUp },
  };
}
