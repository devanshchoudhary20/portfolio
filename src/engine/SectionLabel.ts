import { Container, Graphics, Text } from 'pixi.js';
import { SECTIONS, SECTION_WIDTH, WORLD_WIDTH, GROUND_HEIGHT_RATIO } from '../utils/constants';
import { wrapAround } from '../utils/helpers';

/**
 * Temporary section labels — colored markers showing section boundaries.
 * Helpful during development. Will be removed once real art is in place.
 */
export class SectionLabel extends Container {
  private labels: { text: Text; marker: Graphics; worldX: number }[] = [];
  private screenW = 0;
  private screenH = 0;

  constructor() {
    super();

    for (const section of SECTIONS) {
      const marker = new Graphics();
      this.addChild(marker);

      const text = new Text({
        text: section.name,
        style: {
          fontFamily: 'Patrick Hand, Comic Sans MS, cursive',
          fontSize: 20,
          fill: 0x666666,
          fontWeight: 'bold',
        },
      });
      text.anchor.set(0.5, 1);
      this.addChild(text);

      this.labels.push({ text, marker, worldX: section.x });
    }
  }

  resize(width: number, height: number) {
    this.screenW = width;
    this.screenH = height;
  }

  update(cameraX: number) {
    for (const label of this.labels) {
      // Calculate screen position with wrapping
      let relX = wrapAround(label.worldX - cameraX, WORLD_WIDTH);
      if (relX > WORLD_WIDTH / 2) relX -= WORLD_WIDTH;

      const visible = relX > -200 && relX < this.screenW + 200;
      label.text.visible = visible;
      label.marker.visible = visible;

      if (visible) {
        // Position at top of section
        label.text.x = relX + SECTION_WIDTH / 2;
        label.text.y = 40;

        // Draw a subtle vertical dashed line at section boundary
        const m = label.marker;
        m.clear();
        m.moveTo(relX, 0);
        m.lineTo(relX, this.screenH);
        m.stroke({ color: 0xcccccc, width: 1, alpha: 0.3 });
      }
    }
  }
}
