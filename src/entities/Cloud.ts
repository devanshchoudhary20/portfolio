import { Container, Graphics } from 'pixi.js';
import { bob } from '../utils/helpers';

/**
 * A cute hand-drawn cloud with optional kawaii face.
 * Drifts slowly and bobs gently.
 */
export class Cloud extends Container {
  private gfx: Graphics;
  private time = 0;
  private bobSpeed: number;
  private bobAmp: number;
  private driftSpeed: number;
  private baseY: number;
  private hasFace: boolean;
  private cloudScale: number;

  /** World X position (used for parallax positioning) */
  public worldX: number;

  constructor(opts: {
    worldX: number;
    y: number;
    scale?: number;
    hasFace?: boolean;
    driftSpeed?: number;
  }) {
    super();
    this.worldX = opts.worldX;
    this.baseY = opts.y;
    this.y = opts.y;
    this.cloudScale = opts.scale ?? 1;
    this.hasFace = opts.hasFace ?? Math.random() > 0.5;
    this.driftSpeed = opts.driftSpeed ?? 0.1 + Math.random() * 0.15;
    this.bobSpeed = 1.5 + Math.random() * 1;
    this.bobAmp = 2 + Math.random() * 3;

    this.gfx = new Graphics();
    this.addChild(this.gfx);

    this.scale.set(this.cloudScale);
    this.drawCloud();
  }

  private drawCloud() {
    const g = this.gfx;
    g.clear();

    // Cloud body — overlapping circles for fluffy shape
    const puffs = [
      { x: 0, y: 0, r: 22 },
      { x: -18, y: 4, r: 16 },
      { x: 18, y: 4, r: 16 },
      { x: -10, y: -8, r: 14 },
      { x: 10, y: -8, r: 14 },
    ];

    // Shadow
    for (const p of puffs) {
      g.circle(p.x + 3, p.y + 5, p.r);
    }
    g.fill({ color: 0x000000, alpha: 0.05 });

    // White cloud
    for (const p of puffs) {
      g.circle(p.x, p.y, p.r);
    }
    g.fill({ color: 0xffffff });

    // Outline
    for (const p of puffs) {
      g.circle(p.x, p.y, p.r);
    }
    g.stroke({ color: 0x888888, width: 1.2, alpha: 0.4 });

    // Kawaii face
    if (this.hasFace) {
      // Eyes
      g.circle(-6, -1, 2);
      g.circle(6, -1, 2);
      g.fill({ color: 0x444444 });

      // Blush
      g.circle(-12, 4, 4);
      g.circle(12, 4, 4);
      g.fill({ color: 0xffaaaa, alpha: 0.4 });

      // Smile
      g.arc(0, 3, 5, 0.1, Math.PI - 0.1);
      g.stroke({ color: 0x555555, width: 1.2 });
    }
  }

  update(delta: number) {
    this.time += delta * 0.016;

    // Gentle bob
    this.y = this.baseY + bob(this.time, this.bobAmp, this.bobSpeed);

    // Slow drift (auto-scroll)
    this.worldX += this.driftSpeed * delta;
  }
}
