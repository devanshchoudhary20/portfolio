// World configuration
export const SECTION_WIDTH = 2000; // px per section in world coords
export const TOTAL_SECTIONS = 8;
export const WORLD_WIDTH = SECTION_WIDTH * TOTAL_SECTIONS; // 16000px total

// Scroll
export const SCROLL_SPEED = 1.5; // multiplier for wheel delta → horizontal movement
export const SCROLL_EASE = 0.08; // lerp factor for smooth scrolling (lower = smoother)

// Parallax layer speeds (multiplied by camera movement)
export const PARALLAX = {
  background: 0.1, // notebook lines — barely moves
  midground: 0.5, // trees, buildings, decorative bg elements
  foreground: 1.0, // ground, character, main content
  sky: 0.2, // clouds, sun, flying objects
};

// Notebook paper colors
export const COLORS = {
  paper: 0xf5f0e8,
  lineBlue: 0xc8d4e8,
  marginRed: 0xe8b4b4,
  groundGreen: 0x7db87d,
  groundDark: 0x5a7a5a,
  walkwayBrown: 0xc4a882,
  fenceTeal: 0x8fbfa0,
};

// Line spacing for notebook paper
export const LINE_SPACING = 28;

// Section names and their world X positions
export const SECTIONS = [
  { id: 'welcome', name: 'Welcome', x: 0 },
  { id: 'about', name: 'About Me', x: SECTION_WIDTH },
  { id: 'junglee', name: 'Junglee Games', x: SECTION_WIDTH * 2 },
  { id: 'marrfa', name: 'Marrfa', x: SECTION_WIDTH * 3 },
  { id: 'lambdatest', name: 'LambdaTest', x: SECTION_WIDTH * 4 },
  { id: 'projects', name: 'Projects', x: SECTION_WIDTH * 5 },
  { id: 'skills', name: 'Skills', x: SECTION_WIDTH * 6 },
  { id: 'contact', name: 'Contact', x: SECTION_WIDTH * 7 },
] as const;

// Ground config per section
export const GROUND_HEIGHT_RATIO = 0.25; // bottom 42% of screen — character walks inside the path
