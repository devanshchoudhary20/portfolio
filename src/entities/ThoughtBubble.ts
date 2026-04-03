import { Container, Graphics, Text } from 'pixi.js';

const BUBBLE_PAD_X = 18;
const BUBBLE_PAD_Y = 12;
const FADE_IN_FRAMES = 15;
const FADE_OUT_FRAMES = 15;
const DISPLAY_FRAMES = 120; // ~2 seconds at 60fps

/**
 * A comic-style thought bubble that appears above the character
 * during section transitions, then fades out after 2 seconds.
 */
export class ThoughtBubble extends Container {
  private timer = 0;
  private totalFrames = FADE_IN_FRAMES + DISPLAY_FRAMES + FADE_OUT_FRAMES;
  private active = false;

  private gfx: Graphics;
  private textNode: Text;

  constructor() {
    super();

    this.gfx = new Graphics();
    this.textNode = new Text({
      text: '',
      style: {
        fontFamily: 'Caveat, Comic Sans MS, cursive',
        fontSize: 16,
        fill: 0x333333,
        align: 'center',
        wordWrap: true,
        wordWrapWidth: 220,
      },
    });
    this.textNode.anchor.set(0.5, 0.5);

    this.addChild(this.gfx);
    this.addChild(this.textNode);

    this.visible = false;
    this.alpha = 0;
  }

  show(text: string) {
    this.textNode.text = text;
    this.timer = 0;
    this.active = true;
    this.visible = true;
    this.alpha = 0;
    this.drawBubble();
  }

  private drawBubble() {
    const g = this.gfx;
    g.clear();

    const tw = this.textNode.width + BUBBLE_PAD_X * 2;
    const th = this.textNode.height + BUBBLE_PAD_Y * 2;
    const bx = -tw / 2;
    const by = -th / 2;

    // Shadow
    g.roundRect(bx + 3, by + 3, tw, th, 12);
    g.fill({ color: 0x000000, alpha: 0.08 });

    // Bubble body
    g.roundRect(bx, by, tw, th, 12);
    g.fill({ color: 0xffffff, alpha: 0.95 });
    g.roundRect(bx, by, tw, th, 12);
    g.stroke({ color: 0x444444, width: 1.5, alpha: 0.4 });

    // Thought trail (three small circles descending toward character)
    const dotX = 0;
    const dotStartY = th / 2 + 6;
    g.circle(dotX, dotStartY, 5);
    g.fill({ color: 0xffffff, alpha: 0.9 });
    g.circle(dotX, dotStartY, 5);
    g.stroke({ color: 0x444444, width: 1, alpha: 0.35 });

    g.circle(dotX + 4, dotStartY + 13, 3.5);
    g.fill({ color: 0xffffff, alpha: 0.85 });
    g.circle(dotX + 4, dotStartY + 13, 3.5);
    g.stroke({ color: 0x444444, width: 1, alpha: 0.3 });

    g.circle(dotX + 6, dotStartY + 22, 2);
    g.fill({ color: 0xffffff, alpha: 0.8 });
    g.circle(dotX + 6, dotStartY + 22, 2);
    g.stroke({ color: 0x444444, width: 1, alpha: 0.25 });
  }

  update(delta: number) {
    if (!this.active) return;

    this.timer += delta;

    if (this.timer <= FADE_IN_FRAMES) {
      // Fade in
      this.alpha = this.timer / FADE_IN_FRAMES;
    } else if (this.timer <= FADE_IN_FRAMES + DISPLAY_FRAMES) {
      // Fully visible
      this.alpha = 1;
    } else if (this.timer <= this.totalFrames) {
      // Fade out
      const fadeProgress = (this.timer - FADE_IN_FRAMES - DISPLAY_FRAMES) / FADE_OUT_FRAMES;
      this.alpha = 1 - fadeProgress;
    } else {
      // Done
      this.active = false;
      this.visible = false;
      this.alpha = 0;
    }
  }
}
