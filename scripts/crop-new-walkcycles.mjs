/**
 * Crop the 5 new walk cycle sprite sheets into individual frames.
 * Most are 4 frames in a row (16:9), but gaming is a 2x2 grid.
 */
import sharp from 'sharp';
import { execFileSync } from 'child_process';
import { join } from 'path';

const OUT_DIR = 'public/assets/character';

const SPRITES = [
  // 4-in-a-row layouts
  { input: 'output/walk-college-spritesheet.jpg', prefix: 'walk-college', layout: 'row' },
  { input: 'output/walk-hardhat-spritesheet.jpg', prefix: 'walk-hardhat', layout: 'row' },
  { input: 'output/walk-workshop-spritesheet.jpg', prefix: 'walk-workshop', layout: 'row' },
  { input: 'output/walk-astronaut-spritesheet.jpg', prefix: 'walk-astronaut', layout: 'row' },
  // 2x2 grid layout
  { input: 'output/walk-gaming-spritesheet.jpg', prefix: 'walk-gaming', layout: 'grid' },
];

async function cropRow(input, prefix, meta) {
  const frameWidth = Math.floor(meta.width / 4);
  for (let i = 0; i < 4; i++) {
    const cropPath = join('output', `${prefix}-frame${i + 1}.png`);
    const finalPath = join(OUT_DIR, `${prefix}-frame${i + 1}.png`);

    await sharp(input)
      .extract({ left: i * frameWidth, top: 0, width: frameWidth, height: meta.height })
      .png()
      .toFile(cropPath);

    try {
      execFileSync('rembg', ['i', cropPath, finalPath], { stdio: 'pipe' });
      console.log(`  ✓ ${prefix} frame ${i + 1}`);
    } catch (e) {
      await sharp(cropPath).toFile(finalPath);
      console.log(`  ✗ ${prefix} frame ${i + 1} (rembg failed, using raw crop)`);
    }
  }
}

async function cropGrid(input, prefix, meta) {
  const halfW = Math.floor(meta.width / 2);
  const halfH = Math.floor(meta.height / 2);
  const positions = [
    { left: 0, top: 0 },           // frame 1: top-left
    { left: halfW, top: 0 },       // frame 2: top-right
    { left: 0, top: halfH },       // frame 3: bottom-left
    { left: halfW, top: halfH },   // frame 4: bottom-right
  ];

  for (let i = 0; i < 4; i++) {
    const cropPath = join('output', `${prefix}-frame${i + 1}.png`);
    const finalPath = join(OUT_DIR, `${prefix}-frame${i + 1}.png`);

    await sharp(input)
      .extract({ ...positions[i], width: halfW, height: halfH })
      .png()
      .toFile(cropPath);

    try {
      execFileSync('rembg', ['i', cropPath, finalPath], { stdio: 'pipe' });
      console.log(`  ✓ ${prefix} frame ${i + 1}`);
    } catch (e) {
      await sharp(cropPath).toFile(finalPath);
      console.log(`  ✗ ${prefix} frame ${i + 1} (rembg failed, using raw crop)`);
    }
  }
}

async function main() {
  for (const sprite of SPRITES) {
    const meta = await sharp(sprite.input).metadata();
    console.log(`\n${sprite.prefix}: ${meta.width}x${meta.height} (${sprite.layout})`);

    if (sprite.layout === 'grid') {
      await cropGrid(sprite.input, sprite.prefix, meta);
    } else {
      await cropRow(sprite.input, sprite.prefix, meta);
    }
  }
  console.log('\nDone!');
}

main();
