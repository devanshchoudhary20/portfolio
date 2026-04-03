import { Container } from 'pixi.js';
import { Cloud } from '../entities/Cloud';
import { StickyNote } from '../entities/StickyNote';
import { InfoCard } from '../entities/InfoCard';
import { HandwrittenText } from '../entities/HandwrittenText';
import { WorldSprite } from '../entities/WorldSprite';
import { SECTION_WIDTH, WORLD_WIDTH, GROUND_HEIGHT_RATIO, PARALLAX } from '../utils/constants';
import { wrapAround } from '../utils/helpers';

/** Any entity that has a worldX position */
interface WorldEntity extends Container {
  worldX: number;
  update?: (delta: number) => void;
}

export class WorldManager {
  /** Clouds layer (parallax: sky) */
  public skyLayer: Container;
  /** Content layer (parallax: midground) */
  public contentLayer: Container;

  private clouds: Cloud[] = [];
  private contentItems: WorldEntity[] = [];
  private screenW = 0;
  private screenH = 0;

  constructor() {
    this.skyLayer = new Container();
    this.contentLayer = new Container();
  }

  init() {
    this.createClouds();
    this.createSectionContent();
  }

  resize(width: number, height: number) {
    this.screenW = width;
    this.screenH = height;
  }

  private createClouds() {
    // Spread clouds across the whole world
    const cloudConfigs = [
      { worldX: 200, y: 60, scale: 0.9, hasFace: true },
      { worldX: 800, y: 120, scale: 0.7, hasFace: false },
      { worldX: 1500, y: 80, scale: 1.1, hasFace: true },
      { worldX: 2200, y: 50, scale: 0.6, hasFace: false },
      { worldX: 2800, y: 140, scale: 0.8, hasFace: true },
      { worldX: 3500, y: 70, scale: 1.0, hasFace: false },
      { worldX: 4200, y: 100, scale: 0.7, hasFace: true },
      { worldX: 5000, y: 60, scale: 0.9, hasFace: false },
      { worldX: 5800, y: 130, scale: 0.6, hasFace: true },
      { worldX: 6500, y: 80, scale: 1.0, hasFace: false },
      { worldX: 7200, y: 50, scale: 0.8, hasFace: true },
      { worldX: 8000, y: 110, scale: 0.7, hasFace: false },
      { worldX: 9000, y: 70, scale: 0.9, hasFace: true },
      { worldX: 10000, y: 90, scale: 1.1, hasFace: false },
      { worldX: 11000, y: 60, scale: 0.7, hasFace: true },
      { worldX: 12500, y: 120, scale: 0.8, hasFace: false },
      { worldX: 14000, y: 80, scale: 1.0, hasFace: true },
      { worldX: 15000, y: 50, scale: 0.6, hasFace: false },
    ];

    for (const cfg of cloudConfigs) {
      const cloud = new Cloud(cfg);
      this.clouds.push(cloud);
      this.skyLayer.addChild(cloud);
    }
  }

  private createSectionContent() {
    const groundTop = 1; // Will be multiplied by screen height later. Use relative Y for now.
    // We'll position items using absolute worldX and relative screenY

    // ===== SECTION 1: Welcome (x: 0-2000) =====
    // Layout: Left column = text + social, Right = desk hero
    // Walking character sits at 35% screen on foreground layer — keep content clear of that zone

    // Title text — large, upper-left (offset right to clear margin line)
    this.addContent(new HandwrittenText({
      worldX: 150, worldY: 0.08,
      text: "Hey, I'm\nDevansh",
      fontSize: 58,
      color: 0x2a2a2a,
    }));

    // Subtitle text — below title
    this.addContent(new HandwrittenText({
      worldX: 150, worldY: 0.34,
      text: 'Full Stack Developer &\nSoftware Engineer',
      fontSize: 24,
      color: 0x555555,
    }));

    // Tagline — below subtitle
    this.addContent(new HandwrittenText({
      worldX: 150, worldY: 0.46,
      text: 'I love building things that\nmillions of people use.',
      fontSize: 17,
      color: 0x888888,
    }));

    // Social icons — below tagline, compact
    this.addContent(new WorldSprite({
      worldX: 240, worldY: 0.58,
      texture: 'welcome-social',
      scale: 0.08,
    }));

    // Character at desk waving (hero piece, right of center)
    this.addContent(new WorldSprite({
      worldX: 900, worldY: 0.22,
      texture: 'char-desk-waving',
      scale: 0.30,
    }));

    // Floating code snippet (decorative, upper-right)
    this.addContent(new WorldSprite({
      worldX: 1350, worldY: 0.04,
      texture: 'welcome-snippet',
      scale: 0.10,
      float: true,
      floatAmp: 4,
      floatSpeed: 1.5,
      rotation: 0.05,
    }));

    // Floating code terminal (decorative, far right)
    this.addContent(new WorldSprite({
      worldX: 1650, worldY: 0.12,
      texture: 'welcome-terminal',
      scale: 0.08,
      float: true,
      floatAmp: 5,
      floatSpeed: 1.2,
      rotation: -0.04,
    }));

    // Coffee cup — right of desk
    this.addContent(new WorldSprite({
      worldX: 1300, worldY: 0.42,
      texture: 'welcome-coffee',
      scale: 0.06,
      float: true,
      floatAmp: 2,
      floatSpeed: 1.0,
    }));

    // Headphones — scattered right
    this.addContent(new WorldSprite({
      worldX: 1500, worldY: 0.38,
      texture: 'welcome-headphones',
      scale: 0.06,
    }));

    // Plant — far right
    this.addContent(new WorldSprite({
      worldX: 1750, worldY: 0.32,
      texture: 'welcome-plant',
      scale: 0.07,
    }));

    // Laptop — floating upper-left, near title
    this.addContent(new WorldSprite({
      worldX: 550, worldY: 0.05,
      texture: 'welcome-laptop',
      scale: 0.07,
      float: true,
      floatAmp: 3,
      floatSpeed: 0.8,
      rotation: -0.03,
    }));

    // ===== SECTION 2: About Me (x: 2000-4000) =====
    this.addContent(new StickyNote({
      worldX: SECTION_WIDTH + 350, worldY: 0.08,
      title: 'About\nMe',
      color: 0xb8a0d0, // lavender like Mr. Panda's
      width: 150, height: 130,
      rotation: -0.1,
    }));
    this.addContent(new HandwrittenText({
      worldX: SECTION_WIDTH + 200, worldY: 0.35,
      text: "IIT Patna grad who fell in love with code while studying Mechanical Engineering. 1.5+ years building things used by millions. I obsess over clean UI, fast load times, and making complex things feel simple.",
      fontSize: 16,
      color: 0x444444,
      maxWidth: 420,
    }));

    // ===== SECTION 3: Junglee Games (x: 4000-6000) =====
    this.addContent(new StickyNote({
      worldX: SECTION_WIDTH * 2 + 300, worldY: 0.06,
      title: 'Work\nExperience',
      color: 0xf0c674, // warm orange
      width: 170, height: 140,
      rotation: 0.08,
    }));
    this.addContent(new InfoCard({
      worldX: SECTION_WIDTH * 2 + 150, worldY: 0.30,
      title: 'Product Analyst',
      subtitle: 'Junglee Games',
      date: 'Jun 2023 - Jun 2024',
      bullets: [
        'A/B tested 10+ features for 100K+ users',
        '25% engagement boost, 18% conversion increase',
      ],
    }));
    this.addContent(new InfoCard({
      worldX: SECTION_WIDTH * 2 + 500, worldY: 0.30,
      title: 'Software Engineer I',
      subtitle: 'Junglee Games',
      date: 'Jan 2025',
      bullets: [
        'MFA systems protecting 100M+ users',
        '70% engagement increase on blog platform',
        'Best Developer Award Q2 2024',
      ],
    }));

    // ===== SECTION 4: Marrfa (x: 6000-8000) =====
    this.addContent(new InfoCard({
      worldX: SECTION_WIDTH * 3 + 300, worldY: 0.25,
      title: 'Full Stack Developer',
      subtitle: 'Marrfa (Contract)',
      date: 'Nov 2024 - Jan 2025',
      bullets: [
        'Property dashboard for 500+ properties',
        'Real-time Firebase sync < 200ms',
        '100% accessibility compliance',
      ],
    }));

    // ===== SECTION 5: LambdaTest (x: 8000-10000) =====
    this.addContent(new StickyNote({
      worldX: SECTION_WIDTH * 4 + 200, worldY: 0.06,
      title: 'Current\nRole',
      color: 0x74b0f0, // tech blue
      width: 150, height: 130,
      rotation: -0.06,
    }));
    this.addContent(new InfoCard({
      worldX: SECTION_WIDTH * 4 + 150, worldY: 0.28,
      title: 'MTS - Member of Technical Staff',
      subtitle: 'LambdaTest',
      date: 'Current',
      bullets: [
        'Frontend for products used by Meta, OpenAI, Atlassian',
        'HyperExecute — VM orchestration tool',
        'KaneAI — AI testing agent (NL → live browser actions)',
        'React, Next.js, Jotai, Primer design system',
      ],
      width: 320,
    }));

    // ===== SECTION 6: Projects (x: 10000-12000) =====
    this.addContent(new StickyNote({
      worldX: SECTION_WIDTH * 5 + 350, worldY: 0.06,
      title: 'Projects',
      color: 0xf0a674, // orange
      width: 140, height: 120,
      rotation: 0.05,
    }));
    this.addContent(new InfoCard({
      worldX: SECTION_WIDTH * 5 + 100, worldY: 0.30,
      title: 'Zepto Price Tracker',
      subtitle: 'React, Node.js, Firestore',
      date: 'Personal',
      bullets: [
        '10,000+ products tracked',
        '15% avg savings for users',
      ],
      width: 240,
    }));
    this.addContent(new InfoCard({
      worldX: SECTION_WIDTH * 5 + 400, worldY: 0.30,
      title: 'E-commerce Platform',
      subtitle: 'React, Node.js, MySQL, Stripe',
      date: 'Personal',
      bullets: [
        '1,000+ products, secure payments',
        'Full auth + responsive design',
      ],
      width: 240,
    }));
    this.addContent(new InfoCard({
      worldX: SECTION_WIDTH * 5 + 700, worldY: 0.30,
      title: 'Task Management System',
      subtitle: 'Next.js, Firebase, PWA',
      date: 'Personal',
      bullets: [
        '45% task completion boost',
        'Offline-capable PWA',
      ],
      width: 240,
    }));

    // ===== SECTION 7: Skills (x: 12000-14000) =====
    this.addContent(new StickyNote({
      worldX: SECTION_WIDTH * 6 + 350, worldY: 0.06,
      title: 'Skills',
      color: 0x90d074, // green RPG
      width: 130, height: 120,
      rotation: -0.07,
    }));
    this.addContent(new HandwrittenText({
      worldX: SECTION_WIDTH * 6 + 100, worldY: 0.28,
      text: 'Frontend: React, Next.js, Tailwind, Redux, Material-UI',
      fontSize: 15, color: 0x444444, maxWidth: 400,
    }));
    this.addContent(new HandwrittenText({
      worldX: SECTION_WIDTH * 6 + 100, worldY: 0.38,
      text: 'Backend: Node.js, Express, MongoDB, MySQL, PostgreSQL, Firebase',
      fontSize: 15, color: 0x444444, maxWidth: 400,
    }));
    this.addContent(new HandwrittenText({
      worldX: SECTION_WIDTH * 6 + 100, worldY: 0.48,
      text: 'DevOps: Docker, AWS, GCP, CI/CD',
      fontSize: 15, color: 0x444444, maxWidth: 400,
    }));
    this.addContent(new HandwrittenText({
      worldX: SECTION_WIDTH * 6 + 100, worldY: 0.56,
      text: 'Languages: JavaScript, TypeScript, Python, SQL',
      fontSize: 15, color: 0x444444, maxWidth: 400,
    }));

    // ===== SECTION 8: Contact (x: 14000-16000) =====
    this.addContent(new HandwrittenText({
      worldX: SECTION_WIDTH * 7 + 200, worldY: 0.25,
      text: "Let's build\nsomething\ntogether",
      fontSize: 44,
      color: 0x2a2a2a,
    }));
    this.addContent(new HandwrittenText({
      worldX: SECTION_WIDTH * 7 + 200, worldY: 0.55,
      text: 'devanshchoudhary999@gmail.com\nLinkedIn  |  GitHub',
      fontSize: 16,
      color: 0x666666,
      maxWidth: 400,
    }));
  }

  private addContent(item: WorldEntity) {
    this.contentItems.push(item);
    this.contentLayer.addChild(item);
  }

  update(delta: number, cameraX: number) {
    // Update and position clouds (sky parallax)
    for (const cloud of this.clouds) {
      cloud.update(delta);

      // Position on screen with sky parallax
      let relX = wrapAround(cloud.worldX - cameraX * PARALLAX.sky, WORLD_WIDTH);
      if (relX > WORLD_WIDTH / 2) relX -= WORLD_WIDTH;

      cloud.x = relX;
      cloud.visible = relX > -100 && relX < this.screenW + 100;
    }

    // Position content items (midground parallax)
    for (const item of this.contentItems) {
      let relX = wrapAround(item.worldX - cameraX, WORLD_WIDTH);
      if (relX > WORLD_WIDTH / 2) relX -= WORLD_WIDTH;

      item.x = relX;

      // Convert relative Y (0-1) to screen Y
      if ('worldY' in item && typeof (item as any).worldY === 'number') {
        item.y = (item as any).worldY * this.screenH;
      }

      // Visibility culling
      item.visible = relX > -400 && relX < this.screenW + 400;

      // Update if the entity has an update method
      if (item.update) {
        item.update(delta);
      }
    }
  }
}
