import { Container, Graphics, Text } from 'pixi.js';

/**
 * A hand-drawn sticky note with a title — used for section headers.
 * Like Mr. Panda's "About Me" and "Work Experience" notes.
 */
export class StickyNote extends Container {
  public worldX: number;
  public worldY: number;

  constructor(opts: {
    worldX: number;
    worldY: number;
    title: string;
    color?: number;
    rotation?: number;
    width?: number;
    height?: number;
  }) {
    super();
    this.worldX = opts.worldX;
    this.worldY = opts.worldY;

    const w = opts.width ?? 160;
    const h = opts.height ?? 140;
    const color = opts.color ?? 0xf0c674;
    const rot = opts.rotation ?? (-5 + Math.random() * 10) * (Math.PI / 180);

    const gfx = new Graphics();

    // Shadow
    gfx.roundRect(4, 4, w, h, 3);
    gfx.fill({ color: 0x000000, alpha: 0.1 });

    // Note body
    gfx.roundRect(0, 0, w, h, 3);
    gfx.fill({ color });

    // Fold corner (triangle at bottom-right)
    gfx.moveTo(w - 20, h);
    gfx.lineTo(w, h - 20);
    gfx.lineTo(w, h);
    gfx.fill({ color: 0x000000, alpha: 0.06 });

    // Border
    gfx.roundRect(0, 0, w, h, 3);
    gfx.stroke({ color: 0x000000, width: 1, alpha: 0.15 });

    // Pin/tape at top
    gfx.rect(w / 2 - 15, -4, 30, 8);
    gfx.fill({ color: 0xcccccc, alpha: 0.6 });

    this.addChild(gfx);

    // Title text
    const title = new Text({
      text: opts.title,
      style: {
        fontFamily: 'Caveat, Comic Sans MS, cursive',
        fontSize: 22,
        fill: 0x333333,
        fontWeight: 'bold',
        align: 'center',
        wordWrap: true,
        wordWrapWidth: w - 20,
      },
    });
    title.anchor.set(0.5, 0.5);
    title.x = w / 2;
    title.y = h / 2;
    this.addChild(title);

    this.pivot.set(w / 2, h / 2);
    this.rotation = rot;
  }
}
