import { Application, Container } from 'pixi.js';
import { ScrollManager } from './ScrollManager';
import { NotebookBackground } from './NotebookBackground';
import { Ground } from './Ground';
import { Character } from './Character';
import { SectionLabel } from './SectionLabel';
import { WorldManager } from './WorldManager';
import { loadAllAssets } from './SpriteLoader';

export class Game {
  private app: Application;
  private scroll: ScrollManager | null = null;

  // Layers (back to front)
  private bgLayer: Container;
  private skyLayer: Container;
  private contentLayer: Container;
  private fgLayer: Container;
  private uiLayer: Container;

  // Components (created after assets load)
  private notebook!: NotebookBackground;
  private ground!: Ground;
  private character!: Character;
  private sectionLabels!: SectionLabel;
  private world!: WorldManager;

  private resizeObserver: ResizeObserver | null = null;

  constructor() {
    this.app = new Application();

    this.bgLayer = new Container();
    this.skyLayer = new Container();
    this.contentLayer = new Container();
    this.fgLayer = new Container();
    this.uiLayer = new Container();
  }

  async init(container: HTMLElement) {
    await this.app.init({
      resizeTo: container,
      antialias: true,
      backgroundColor: 0xf5f0e8,
      resolution: Math.min(window.devicePixelRatio, 2),
      autoDensity: true,
    });

    container.appendChild(this.app.canvas);

    // Load all sprite assets BEFORE creating any sprite-based components
    try {
      await loadAllAssets();
    } catch (e) {
      console.warn('Some assets failed to load:', e);
    }

    // Now create components (textures are available)
    this.notebook = new NotebookBackground();
    this.ground = new Ground();
    this.character = new Character();
    this.sectionLabels = new SectionLabel();
    this.world = new WorldManager();

    // Layer hierarchy (back to front)
    this.app.stage.addChild(this.bgLayer);
    this.app.stage.addChild(this.skyLayer);
    this.app.stage.addChild(this.contentLayer);
    this.app.stage.addChild(this.fgLayer);
    this.app.stage.addChild(this.uiLayer);

    // Add components to layers
    this.bgLayer.addChild(this.notebook);
    this.skyLayer.addChild(this.world.skyLayer);
    this.contentLayer.addChild(this.world.contentLayer);
    this.fgLayer.addChild(this.ground);
    this.fgLayer.addChild(this.character);
    this.uiLayer.addChild(this.sectionLabels);

    // Init scroll
    this.scroll = new ScrollManager(this.app.canvas as HTMLCanvasElement);

    // Expose game instance for live debugging in browser console
    (window as any).__game = this;

    // Init ground sprites and gates
    this.ground.init();

    // Init world content
    this.world.init();

    // Initial sizing
    this.handleResize();

    // Watch for resize
    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(container);

    // Start game loop
    this.app.ticker.add((ticker) => this.update(ticker.deltaTime));
  }

  private handleResize() {
    const w = this.app.screen.width;
    const h = this.app.screen.height;

    this.notebook.resize(w, h);
    this.ground.resize(w, h);
    this.character.positionOnScreen(w, h);
    this.sectionLabels.resize(w, h);
    this.world.resize(w, h);
  }

  private update(delta: number) {
    if (!this.scroll) return;

    this.scroll.update();
    const cameraX = this.scroll.cameraX;

    this.ground.draw(cameraX);
    this.character.update(delta, this.scroll.isScrolling, cameraX);
    this.sectionLabels.update(cameraX);
    this.world.update(delta, cameraX);
  }

  destroy() {
    this.scroll?.destroy();
    this.resizeObserver?.disconnect();
    this.app.destroy(true, { children: true });
  }
}
