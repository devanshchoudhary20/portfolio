/** Linear interpolation */
export function lerp(current: number, target: number, factor: number): number {
  return current + (target - current) * factor;
}

/** Wrap a value within [0, max) for infinite looping */
export function wrapAround(value: number, max: number): number {
  return ((value % max) + max) % max;
}

/** Clamp value between min and max */
export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/** Eased sine wave for bobbing animations */
export function bob(time: number, amplitude: number, frequency: number): number {
  return Math.sin(time * frequency) * amplitude;
}

/** Check if a world-X position is visible given camera position and viewport width */
export function isVisible(
  worldX: number,
  objectWidth: number,
  cameraX: number,
  viewportWidth: number,
  worldWidth: number
): boolean {
  // Account for wrapping
  const relX = wrapAround(worldX - cameraX, worldWidth);
  const adjustedX = relX > worldWidth / 2 ? relX - worldWidth : relX;
  return adjustedX + objectWidth > -200 && adjustedX < viewportWidth + 200;
}
