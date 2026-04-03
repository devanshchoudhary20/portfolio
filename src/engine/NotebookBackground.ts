import { Container, Graphics } from 'pixi.js';
import { COLORS, LINE_SPACING } from '../utils/constants';

/**
 * Draws the notebook paper background — lines + red margin.
 * This is a static layer that tiles/repeats and barely moves (parallax: background).
 */
export class NotebookBackground extends Container {
  private gfx: Graphics;
  private screenW = 0;
  private screenH = 0;

  constructor() {
    super();
    this.gfx = new Graphics();
    this.addChild(this.gfx);
  }

  /** Redraw when viewport size changes */
  resize(width: number, height: number) {
    this.screenW = width;
    this.screenH = height;
    this.draw();
  }

  private draw() {
    const g = this.gfx;
    g.clear();

    const w = this.screenW;
    const h = this.screenH;

    // Paper background
    g.rect(0, 0, w, h);
    g.fill({ color: COLORS.paper });

    // Horizontal blue lines
    for (let y = LINE_SPACING; y < h; y += LINE_SPACING) {
      g.moveTo(0, y);
      g.lineTo(w, y);
      g.stroke({ color: COLORS.lineBlue, width: 1, alpha: 0.5 });
    }

    // Red margin line (about 8% from left)
    const marginX = w * 0.08;
    g.moveTo(marginX, 0);
    g.lineTo(marginX, h);
    g.stroke({ color: COLORS.marginRed, width: 1.5, alpha: 0.6 });
  }
}
