import { Container, Sprite, TilingSprite, Texture } from 'pixi.js';
import { GROUND_HEIGHT_RATIO, WORLD_WIDTH, SECTION_WIDTH, SECTIONS } from '../utils/constants';
import { wrapAround } from '../utils/helpers';
import { tex } from './SpriteLoader';

/** Maps section ID → ground texture alias. Contact has no ground (space). */
const GROUND_TEXTURES: Record<string, string> = {
  welcome: 'ground-welcome',
  about: 'ground-about',
  junglee: 'ground-junglee',
  marrfa: 'ground-marrfa',
  lambdatest: 'ground-lambdatest',
  projects: 'ground-projects',
  skills: 'ground-skills',
};

export class Ground extends Container {
  private screenW = 0;
  private screenH = 0;
  private groundH = 0;

  private sectionSprites: { sprite: TilingSprite; worldX: number; texture: Texture }[] = [];
  private gates: { sprite: Sprite; worldX: number }[] = [];
  private spaceBg: Sprite | null = null;

  constructor() {
    super();
  }

  init() {
    for (const section of SECTIONS) {
      const textureAlias = GROUND_TEXTURES[section.id];
      if (!textureAlias) continue;

      const texture = tex(textureAlias);
      const sprite = new TilingSprite({
        texture,
        width: SECTION_WIDTH,
        height: texture.height,
      });
      // Anchor at bottom-left so it sits flush at screen bottom
      sprite.anchor.set(0, 1);
      this.addChild(sprite);
      this.sectionSprites.push({ sprite, worldX: section.x, texture });
    }

    // Space background for contact section
    const spaceTexture = tex('bg-space');
    if (spaceTexture && spaceTexture !== Texture.EMPTY) {
      this.spaceBg = new Sprite(spaceTexture);
      this.spaceBg.anchor.set(0.5, 0.5);
      this.addChild(this.spaceBg);
    }

    // Gate archways between sections (skip adjacent to contact)
    for (let i = 0; i < SECTIONS.length; i++) {
      const currentId = SECTIONS[i].id;
      const nextId = SECTIONS[(i + 1) % SECTIONS.length]?.id;
      if (currentId === 'contact' || nextId === 'contact') continue;

      const gateTexture = tex('gate-archway');
      const gate = new Sprite(gateTexture);
      gate.anchor.set(0.5, 1);
      this.addChild(gate);
      this.gates.push({
        sprite: gate,
        worldX: SECTIONS[(i + 1) % SECTIONS.length].x,
      });
    }
  }

  resize(width: number, height: number) {
    this.screenW = width;
    this.screenH = height;
    this.groundH = height * GROUND_HEIGHT_RATIO;
  }

  draw(cameraX: number) {
    const groundBottom = this.screenH;
    const groundTop = this.screenH - this.groundH;

    // Ground tiles — positioned at screen bottom, filling full ground height
    for (const entry of this.sectionSprites) {
      let relX = wrapAround(entry.worldX - cameraX, WORLD_WIDTH);
      if (relX > WORLD_WIDTH / 2) relX -= WORLD_WIDTH;

      entry.sprite.x = relX;
      entry.sprite.y = groundBottom;
      entry.sprite.width = SECTION_WIDTH;
      entry.sprite.height = this.groundH;
      entry.sprite.tileScale.set(this.groundH / entry.texture.height);

      entry.sprite.visible = relX + SECTION_WIDTH > -100 && relX < this.screenW + 100;
    }

    // Space background — covers full contact section
    if (this.spaceBg) {
      const contactX = SECTION_WIDTH * 7;
      let relX = wrapAround(contactX + SECTION_WIDTH / 2 - cameraX, WORLD_WIDTH);
      if (relX > WORLD_WIDTH / 2) relX -= WORLD_WIDTH;

      this.spaceBg.x = relX;
      this.spaceBg.y = this.screenH / 2;

      const scaleX = SECTION_WIDTH / this.spaceBg.texture.width;
      const scaleY = this.screenH / this.spaceBg.texture.height;
      this.spaceBg.scale.set(Math.max(scaleX, scaleY));

      this.spaceBg.visible = relX > -SECTION_WIDTH && relX < this.screenW + SECTION_WIDTH;
    }

    // Gate archways — skewed for 3D perspective
    for (const gate of this.gates) {
      let relX = wrapAround(gate.worldX - cameraX, WORLD_WIDTH);
      if (relX > WORLD_WIDTH / 2) relX -= WORLD_WIDTH;

      gate.sprite.x = relX;
      gate.sprite.y = groundTop;

      const gateH = this.screenH * 0.4;
      const aspect = gate.sprite.texture.width / gate.sprite.texture.height;
      gate.sprite.height = gateH;
      gate.sprite.width = gateH * aspect;

      // Slight skew for 3D depth
      gate.sprite.skew.set(0, 0.15);

      gate.sprite.visible = relX > -300 && relX < this.screenW + 300;
    }
  }
}
