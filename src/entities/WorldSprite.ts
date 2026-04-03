import { Container, Sprite } from 'pixi.js';
import { tex } from '../engine/SpriteLoader';
import { bob } from '../utils/helpers';

/**
 * An image-based world entity — positioned in world coordinates with optional animation.
 */
export class WorldSprite extends Container {
  public worldX: number;
  public worldY: number;

  private sprite: Sprite;
  private time = 0;
  private floatAmp: number;
  private floatSpeed: number;
  private baseY = 0;

  constructor(opts: {
    worldX: number;
    worldY: number;
    texture: string;
    scale?: number;
    anchor?: { x: number; y: number };
    float?: boolean;
    floatAmp?: number;
    floatSpeed?: number;
    rotation?: number;
    alpha?: number;
  }) {
    super();
    this.worldX = opts.worldX;
    this.worldY = opts.worldY;

    this.sprite = new Sprite(tex(opts.texture));
    this.sprite.anchor.set(opts.anchor?.x ?? 0.5, opts.anchor?.y ?? 0.5);

    if (opts.scale) {
      this.sprite.scale.set(opts.scale);
    }
    if (opts.rotation) {
      this.sprite.rotation = opts.rotation;
    }
    if (opts.alpha !== undefined) {
      this.sprite.alpha = opts.alpha;
    }

    this.floatAmp = opts.float ? (opts.floatAmp ?? 5) : 0;
    this.floatSpeed = opts.floatSpeed ?? 1.5;

    this.addChild(this.sprite);
  }

  update(delta: number) {
    if (this.floatAmp > 0) {
      this.time += delta * 0.016;
      this.sprite.y = bob(this.time, this.floatAmp, this.floatSpeed);
    }
  }
}
