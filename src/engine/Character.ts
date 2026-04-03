import { Container, Sprite, Texture } from 'pixi.js';
import { GROUND_HEIGHT_RATIO, SECTION_WIDTH, WORLD_WIDTH, SECTIONS } from '../utils/constants';
import { bob, wrapAround } from '../utils/helpers';
import { tex } from './SpriteLoader';
import { ThoughtBubble } from '../entities/ThoughtBubble';

const WALK_FRAME_ORDER = [1, 2, 3, 4];
const FRAME_DURATION = 8;
const IDLE_DELAY = 180; // ~3 seconds at 60fps

/** Maps section ID → idle texture alias, walk frame prefix, and optional scale override */
const DEFAULT_SCALE = 0.15;
const SECTION_OUTFITS: Record<string, { idle: string; walkPrefix: string; scale?: number }> = {
  welcome:    { idle: 'char-base',      walkPrefix: 'walk-hoodie' },
  about:      { idle: 'char-college',   walkPrefix: 'walk-college' },
  junglee:    { idle: 'char-gaming',    walkPrefix: 'walk-gaming', scale: 0.3 },
  marrfa:     { idle: 'char-hardhat',   walkPrefix: 'walk-hardhat' },
  lambdatest: { idle: 'char-labcoat',   walkPrefix: 'walk-labcoat' },
  projects:   { idle: 'char-workshop',  walkPrefix: 'walk-workshop' },
  skills:     { idle: 'char-rpg',       walkPrefix: 'walk-rpg' },
  contact:    { idle: 'char-astronaut', walkPrefix: 'walk-astronaut' },
};

/**
 * The main character sprite — walks when scrolling, idles when stopped.
 * Changes outfit based on which section the character is standing in.
 */
export class Character extends Container {
  private sprite: Sprite;
  private time = 0;
  private screenW = 0;

  // Walk animation state
  private walkFrames: Texture[] = [];
  private idleTexture: Texture;
  private currentFrame = 0;
  private frameTicker = 0;

  // Idle transition delay
  private idleTimer = 0;
  private isInWalkPose = false;

  // Section tracking
  private currentSectionId = 'welcome';
  private walkScale = DEFAULT_SCALE;

  // Thought bubble
  private thoughtBubble: ThoughtBubble;

  constructor() {
    super();

    this.idleTexture = tex('char-base');
    this.walkFrames = WALK_FRAME_ORDER.map((i) => tex(`walk-hoodie-${i}`));

    this.sprite = new Sprite(this.idleTexture);
    this.sprite.anchor.set(0.5, 1);
    this.sprite.scale.set(DEFAULT_SCALE);
    this.addChild(this.sprite);

    this.thoughtBubble = new ThoughtBubble();
    this.addChild(this.thoughtBubble);
  }

  private screenH = 0;
  private baseY = 0;

  positionOnScreen(screenW: number, screenH: number) {
    this.screenW = screenW;
    this.screenH = screenH;
    this.x = screenW * 0.35;
    // Position character feet at top of ground area
    this.baseY = screenH - screenH * GROUND_HEIGHT_RATIO +150;
    this.y = this.baseY;
  }

  /** Call each frame with the current camera position */
  update(delta: number, isScrolling: boolean, cameraX?: number) {
    this.time += delta * 0.016;

    // Always check section — not just when scrolling
    if (cameraX !== undefined) {
      this.updateSection(cameraX);
    }

    // Float in parabola during contact (space) section
    if (this.currentSectionId === 'contact' && cameraX !== undefined) {
      const characterWorldX = cameraX + this.screenW * 0.35;
      const wrapped = wrapAround(characterWorldX, WORLD_WIDTH);
      const posInSection = wrapped - SECTION_WIDTH * 7; // contact is section index 7
      const t = posInSection / SECTION_WIDTH; // 0→1 through the section
      // Parabola: peaks at center of section, returns to ground at edges
      const parabolaY = -4 * t * (1 - t); // range: 0 to -1
      const floatHeight = this.screenH * 0.35;
      this.y = this.baseY + parabolaY * floatHeight;
    } else {
      this.y = this.baseY;
    }

    // Position thought bubble above character sprite and tick it
    this.thoughtBubble.x = 0;
    this.thoughtBubble.y = -this.sprite.height - 40;
    this.thoughtBubble.update(delta);

    if (isScrolling) {
      this.idleTimer = 0;
      if (!this.isInWalkPose) {
        this.isInWalkPose = true;
        this.sprite.scale.set(this.walkScale);
      }

      this.frameTicker += delta;
      if (this.frameTicker >= FRAME_DURATION) {
        this.frameTicker = 0;
        this.currentFrame = (this.currentFrame + 1) % this.walkFrames.length;
        this.sprite.texture = this.walkFrames[this.currentFrame];
      }

      this.sprite.y = bob(this.time, 2, 5);
    } else if (this.isInWalkPose) {
      this.idleTimer += delta;

      if (this.idleTimer >= IDLE_DELAY) {
        this.isInWalkPose = false;
        this.sprite.texture = this.idleTexture;
        this.sprite.scale.set(DEFAULT_SCALE);
        this.currentFrame = 0;
        this.frameTicker = 0;
      }

      this.sprite.y = bob(this.time, 1.5, 2);
    } else {
      this.sprite.y = bob(this.time, 1, 1.5);
    }
  }

  private updateSection(cameraX: number) {
    // The character is positioned at 35% of screen width.
    // Its actual world position = cameraX + (screenW * 0.35)
    const characterWorldX = cameraX + this.screenW * 0.35;
    const wrapped = wrapAround(characterWorldX, WORLD_WIDTH);
    const sectionIndex = Math.floor(wrapped / SECTION_WIDTH);
    const sectionId = SECTIONS[sectionIndex]?.id ?? 'welcome';

    if (sectionId !== this.currentSectionId) {
      this.currentSectionId = sectionId;
      this.thoughtBubble.show('See i can do MoonWalk too.');
      const outfit = SECTION_OUTFITS[sectionId] ?? SECTION_OUTFITS.welcome;

      // Update idle texture
      this.idleTexture = tex(outfit.idle);

      // Update walk frames
      this.walkFrames = WALK_FRAME_ORDER.map((i) => tex(`${outfit.walkPrefix}-${i}`));

      // Store per-outfit walk scale
      this.walkScale = outfit.scale ?? DEFAULT_SCALE;

      // Swap texture immediately — whether walking or idle
      if (this.isInWalkPose) {
        this.sprite.texture = this.walkFrames[this.currentFrame % this.walkFrames.length];
        this.sprite.scale.set(this.walkScale);
      } else {
        this.sprite.texture = this.idleTexture;
        this.sprite.scale.set(DEFAULT_SCALE);
      }
    }
  }
}
