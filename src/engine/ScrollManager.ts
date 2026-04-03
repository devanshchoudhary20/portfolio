import { SCROLL_SPEED, SCROLL_EASE, WORLD_WIDTH } from '../utils/constants';
import { lerp, wrapAround } from '../utils/helpers';

export class ScrollManager {
  /** Where the camera actually is (smoothed) */
  public cameraX = 0;

  /** Where the camera wants to be (raw scroll target) */
  private targetX = 0;

  /** Whether the user is actively scrolling */
  public isScrolling = false;
  private scrollTimeout: ReturnType<typeof setTimeout> | null = null;

  constructor(private canvas: HTMLCanvasElement) {
    this.handleWheel = this.handleWheel.bind(this);
    this.canvas.addEventListener('wheel', this.handleWheel, { passive: false });
  }

  private handleWheel(e: WheelEvent) {
    e.preventDefault();

    // Use deltaY (vertical scroll) as horizontal movement
    // Also support horizontal trackpad gestures via deltaX
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    this.targetX += delta * SCROLL_SPEED;

    // Keep targetX positive by wrapping
    this.targetX = wrapAround(this.targetX, WORLD_WIDTH);

    // Track scroll activity
    this.isScrolling = true;
    if (this.scrollTimeout) clearTimeout(this.scrollTimeout);
    this.scrollTimeout = setTimeout(() => {
      this.isScrolling = false;
    }, 150);
  }

  /** Call every frame to smoothly interpolate camera toward target */
  update() {
    // Handle wrapping edge case: if target and camera are on opposite sides of the wrap point,
    // take the shorter path
    let diff = this.targetX - this.cameraX;
    if (diff > WORLD_WIDTH / 2) diff -= WORLD_WIDTH;
    if (diff < -WORLD_WIDTH / 2) diff += WORLD_WIDTH;

    this.cameraX += diff * SCROLL_EASE;
    this.cameraX = wrapAround(this.cameraX, WORLD_WIDTH);
  }

  destroy() {
    this.canvas.removeEventListener('wheel', this.handleWheel);
    if (this.scrollTimeout) clearTimeout(this.scrollTimeout);
  }
}
