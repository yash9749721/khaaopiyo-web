import {
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';

/**
 * Shared `@dnd-kit` sensor configuration supporting mouse, mobile touch, and keyboard.
 * @param {object} [options]
 * @param {number} [options.distance=6] Pointer drag threshold in pixels.
 * @param {number} [options.touchDelay=140] Touch press delay in milliseconds.
 */
export function useSortableSensors({ distance = 6, touchDelay = 140 } = {}) {
  return useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance } }),
    useSensor(TouchSensor, { activationConstraint: { delay: touchDelay, tolerance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );
}
