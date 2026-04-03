import { Container, Text } from 'pixi.js';

/**
 * Large hand-drawn style text — for section titles and hero text.
 * Uses Caveat for titles, Patrick Hand for body text.
 */
export class HandwrittenText extends Container {
  public worldX: number;
  public worldY: number;

  constructor(opts: {
    worldX: number;
    worldY: number;
    text: string;
    fontSize?: number;
    color?: number;
    maxWidth?: number;
    align?: 'left' | 'center' | 'right';
  }) {
    super();
    this.worldX = opts.worldX;
    this.worldY = opts.worldY;

    const fontSize = opts.fontSize ?? 36;
    // Use Caveat for larger headings, Patrick Hand for body
    const fontFamily = fontSize >= 30
      ? 'Caveat, Comic Sans MS, cursive'
      : 'Patrick Hand, Comic Sans MS, cursive';

    const text = new Text({
      text: opts.text,
      style: {
        fontFamily,
        fontSize,
        fill: opts.color ?? 0x333333,
        fontWeight: fontSize >= 30 ? 'bold' : 'normal',
        wordWrap: true,
        wordWrapWidth: opts.maxWidth ?? 500,
        align: opts.align ?? 'left',
        lineHeight: fontSize * 1.3,
      },
    });

    this.addChild(text);
  }
}
