import { Assets, Texture } from 'pixi.js';

/**
 * Centralized asset loader — loads all textures upfront and caches them.
 */

const ASSET_MANIFEST: Record<string, string> = {
  // Character
  'char-base': '/assets/character/character-base.png',
  'char-desk-waving': '/assets/character/character-desk-waving.png',
  'char-typing': '/assets/character/character-typing-desk.png',
  'char-walk': '/assets/character/character-walk-cycle.png',
  'char-idle': '/assets/character/character-idle-spritesheet.png',
  'char-waving-goodbye': '/assets/character/character-waving-goodbye.png',
  'char-college': '/assets/character/character-college-hoodie.png',
  'char-gaming': '/assets/character/character-gaming-headset.png',
  'char-hardhat': '/assets/character/character-hardhat-builder.png',
  'char-labcoat': '/assets/character/character-labcoat-tech.png',
  'char-workshop': '/assets/character/character-workshop-apron.png',
  'char-rpg': '/assets/character/character-rpg-hero.png',
  'char-astronaut': '/assets/character/character-astronaut.png',
  'char-graduation': '/assets/character/character-graduation.png',
  'char-playing-cards': '/assets/character/character-playing-cards.png',
  'char-viewing-dashboard': '/assets/character/character-viewing-dashboard.png',
  'char-presenting-ai': '/assets/character/character-presenting-ai.png',
  'char-building-workbench': '/assets/character/character-building-workbench.png',
  'char-casting-spell': '/assets/character/character-casting-spell.png',
  'char-floating-space': '/assets/character/character-floating-space.png',

  // Walk cycle frames (hoodie)
  'walk-hoodie-1': '/assets/character/walk-hoodie-frame1.png',
  'walk-hoodie-2': '/assets/character/walk-hoodie-frame2.png',
  'walk-hoodie-3': '/assets/character/walk-hoodie-frame3.png',
  'walk-hoodie-4': '/assets/character/walk-hoodie-frame4.png',

  // Walk cycle frames (labcoat)
  'walk-labcoat-1': '/assets/character/walk-labcoat-frame1.png',
  'walk-labcoat-2': '/assets/character/walk-labcoat-frame2.png',
  'walk-labcoat-3': '/assets/character/walk-labcoat-frame3.png',
  'walk-labcoat-4': '/assets/character/walk-labcoat-frame4.png',

  // Walk cycle frames (rpg)
  'walk-rpg-1': '/assets/character/walk-rpg-frame1.png',
  'walk-rpg-2': '/assets/character/walk-rpg-frame2.png',
  'walk-rpg-3': '/assets/character/walk-rpg-frame3.png',
  'walk-rpg-4': '/assets/character/walk-rpg-frame4.png',

  // Walk cycle frames (college)
  'walk-college-1': '/assets/character/walk-college-frame1.png',
  'walk-college-2': '/assets/character/walk-college-frame2.png',
  'walk-college-3': '/assets/character/walk-college-frame3.png',
  'walk-college-4': '/assets/character/walk-college-frame4.png',

  // Walk cycle frames (gaming)
  'walk-gaming-1': '/assets/character/walk-gaming-frame1.png',
  'walk-gaming-2': '/assets/character/walk-gaming-frame2.png',
  'walk-gaming-3': '/assets/character/walk-gaming-frame3.png',
  'walk-gaming-4': '/assets/character/walk-gaming-frame4.png',

  // Walk cycle frames (hardhat)
  'walk-hardhat-1': '/assets/character/walk-hardhat-frame1.png',
  'walk-hardhat-2': '/assets/character/walk-hardhat-frame2.png',
  'walk-hardhat-3': '/assets/character/walk-hardhat-frame3.png',
  'walk-hardhat-4': '/assets/character/walk-hardhat-frame4.png',

  // Walk cycle frames (workshop)
  'walk-workshop-1': '/assets/character/walk-workshop-frame1.png',
  'walk-workshop-2': '/assets/character/walk-workshop-frame2.png',
  'walk-workshop-3': '/assets/character/walk-workshop-frame3.png',
  'walk-workshop-4': '/assets/character/walk-workshop-frame4.png',

  // Walk cycle frames (astronaut)
  'walk-astronaut-1': '/assets/character/walk-astronaut-frame1.png',
  'walk-astronaut-2': '/assets/character/walk-astronaut-frame2.png',
  'walk-astronaut-3': '/assets/character/walk-astronaut-frame3.png',
  'walk-astronaut-4': '/assets/character/walk-astronaut-frame4.png',

  // Backgrounds
  'bg-notebook': '/assets/backgrounds/bg-notebook-paper.png',
  'bg-space': '/assets/backgrounds/bg-contact-space.png',
  'ground-welcome': '/assets/backgrounds/ground-welcome-desk.png',
  'ground-about': '/assets/backgrounds/ground-about-campus.png',
  'ground-junglee': '/assets/backgrounds/ground-junglee-arcade.png',
  'ground-marrfa': '/assets/backgrounds/ground-marrfa-sidewalk.png',
  'ground-lambdatest': '/assets/backgrounds/ground-lambdatest-techfloor.png',
  'ground-projects': '/assets/backgrounds/ground-projects-workshop.png',
  'ground-skills': '/assets/backgrounds/ground-skills-rpg.png',

  // Welcome section
  'welcome-desk': '/assets/sections/welcome/welcome-desk-monitors.png',
  'welcome-laptop': '/assets/sections/welcome/welcome-laptop.png',
  'welcome-coffee': '/assets/sections/welcome/welcome-coffee-cup.png',
  'welcome-headphones': '/assets/sections/welcome/welcome-headphones.png',
  'welcome-plant': '/assets/sections/welcome/welcome-plant.png',
  'welcome-terminal': '/assets/sections/welcome/welcome-code-terminal.png',
  'welcome-snippet': '/assets/sections/welcome/welcome-code-snippet.png',
  'welcome-social': '/assets/sections/welcome/welcome-social-icons.png',
  'welcome-title': '/assets/sections/welcome/welcome-title-text.png',
  'welcome-subtitle': '/assets/sections/welcome/welcome-subtitle-text.png',

  // UI / Transitions
  'gate-archway': '/assets/ui/gate-archway.png',
};

let loaded = false;

export async function loadAllAssets(
  onProgress?: (progress: number) => void,
): Promise<void> {
  if (loaded) return;

  const entries = Object.entries(ASSET_MANIFEST);

  for (const [alias, src] of entries) {
    Assets.add({ alias, src });
  }

  // Load assets individually so one failure doesn't block everything
  const aliases = entries.map(([alias]) => alias);
  let done = 0;
  await Promise.all(
    aliases.map(async (alias) => {
      try {
        await Assets.load(alias);
      } catch (e) {
        console.warn(`Failed to load asset: ${alias}`, e);
      }
      done++;
      onProgress?.(done / aliases.length);
    }),
  );

  loaded = true;
}

export function tex(alias: string): Texture {
  return Assets.get<Texture>(alias) ?? Texture.EMPTY;
}
