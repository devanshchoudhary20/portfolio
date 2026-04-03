import { Container, Graphics, Text } from 'pixi.js';

/**
 * A hand-drawn info card — used for work experience and project entries.
 * Looks like a piece of torn notebook paper with content.
 */
export class InfoCard extends Container {
  public worldX: number;
  public worldY: number;

  constructor(opts: {
    worldX: number;
    worldY: number;
    title: string;
    subtitle: string;
    date: string;
    bullets: string[];
    width?: number;
    dark?: boolean;
  }) {
    super();
    this.worldX = opts.worldX;
    this.worldY = opts.worldY;

    const w = opts.width ?? 280;
    const isDark = opts.dark ?? false;
    const padding = 14;
    const lineHeight = 18;

    // Calculate height based on content
    const headerHeight = 50;
    const bulletHeight = opts.bullets.length * lineHeight;
    const h = headerHeight + bulletHeight + padding * 2 + 10;

    const gfx = new Graphics();

    // Shadow
    gfx.roundRect(4, 4, w, h, 6);
    gfx.fill({ color: 0x000000, alpha: 0.1 });

    // Card body
    gfx.roundRect(0, 0, w, h, 6);
    gfx.fill({ color: isDark ? 0x3a3a3a : 0xfafaf5 });
    gfx.roundRect(0, 0, w, h, 6);
    gfx.stroke({ color: isDark ? 0x555555 : 0xcccccc, width: 1.5 });

    // Lined paper effect
    if (!isDark) {
      for (let ly = 30; ly < h; ly += lineHeight) {
        gfx.moveTo(padding, ly);
        gfx.lineTo(w - padding, ly);
        gfx.stroke({ color: 0xc8d4e8, width: 0.5, alpha: 0.5 });
      }
    }

    this.addChild(gfx);

    // Title
    const titleText = new Text({
      text: opts.title,
      style: {
        fontFamily: 'Patrick Hand, Comic Sans MS, cursive',
        fontSize: 15,
        fill: isDark ? 0xeeeeee : 0x333333,
        fontWeight: 'bold',
        wordWrap: true,
        wordWrapWidth: w - padding * 2,
      },
    });
    titleText.x = padding;
    titleText.y = padding;
    this.addChild(titleText);

    // Subtitle + Date
    const subText = new Text({
      text: `${opts.subtitle}  |  ${opts.date}`,
      style: {
        fontFamily: 'Patrick Hand, Comic Sans MS, cursive',
        fontSize: 11,
        fill: isDark ? 0xaaaaaa : 0x777777,
        wordWrap: true,
        wordWrapWidth: w - padding * 2,
      },
    });
    subText.x = padding;
    subText.y = padding + 22;
    this.addChild(subText);

    // Divider
    gfx.moveTo(padding, headerHeight);
    gfx.lineTo(w - padding, headerHeight);
    gfx.stroke({ color: isDark ? 0x666666 : 0xcccccc, width: 1 });

    // Bullets
    opts.bullets.forEach((bullet, i) => {
      const bText = new Text({
        text: `- ${bullet}`,
        style: {
          fontFamily: 'Patrick Hand, Comic Sans MS, cursive',
          fontSize: 11,
          fill: isDark ? 0xdddddd : 0x555555,
          wordWrap: true,
          wordWrapWidth: w - padding * 2 - 10,
        },
      });
      bText.x = padding + 5;
      bText.y = headerHeight + 8 + i * lineHeight;
      this.addChild(bText);
    });
  }
}
