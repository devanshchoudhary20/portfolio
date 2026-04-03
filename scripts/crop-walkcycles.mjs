/**
 * Crop walk cycle sprite sheets into individual frames.
 * Each sprite sheet has 4 frames arranged horizontally.
 * After cropping, run rembg on each frame.
 */
import sharp from 'sharp';
import { execFileSync } from 'child_process';
import { join } from 'path';

const SPRITES = [
  { input: 'output/character-walk-cycle.jpg', prefix: 'walk-hoodie', frames: 4 },
  { input: 'output/character-walk-cycle-labcoat.jpg', prefix: 'walk-labcoat', frames: 4 },
  { input: 'output/character-walk-cycle-rpg.jpg', prefix: 'walk-rpg', frames: 4 },
];

const OUT_DIR = 'public/assets/character';

async function cropAndProcess() {
  for (const sprite of SPRITES) {
    const meta = await sharp(sprite.input).metadata();
    const frameWidth = Math.floor(meta.width / sprite.frames);
    const frameHeight = meta.height;

    console.log(`\n${sprite.prefix}: ${meta.width}x${meta.height} → ${sprite.frames} frames of ${frameWidth}x${frameHeight}`);

    for (let i = 0; i < sprite.frames; i++) {
      const cropPath = join('output', `${sprite.prefix}-frame${i + 1}.png`);
      const finalPath = join(OUT_DIR, `${sprite.prefix}-frame${i + 1}.png`);

      // Crop frame from sprite sheet
      await sharp(sprite.input)
        .extract({
          left: i * frameWidth,
          top: 0,
          width: frameWidth,
          height: frameHeight,
        })
        .png()
        .toFile(cropPath);

      // Run rembg to remove background
      try {
        execFileSync('rembg', ['i', cropPath, finalPath], { stdio: 'pipe' });
        console.log(`  ✓ frame ${i + 1}`);
      } catch (e) {
        console.error(`  ✗ frame ${i + 1}: rembg failed`);
        // Fallback: just copy the cropped version
        await sharp(cropPath).toFile(finalPath);
      }
    }

    // Also create a mirrored version of frame 1 as an extra frame
    // This gives us a "fake opposite leg" for better walk animation
    const mirrorPath = join(OUT_DIR, `${sprite.prefix}-frame1-mirror.png`);
    const frame1Path = join(OUT_DIR, `${sprite.prefix}-frame1.png`);
    await sharp(frame1Path).flop().toFile(mirrorPath);
    console.log(`  ✓ frame 1 mirrored`);
  }

  console.log('\nDone! Walk cycle frames ready.');
}

cropAndProcess();
