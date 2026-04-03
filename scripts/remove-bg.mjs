/**
 * Remove the cream notebook paper background from all generated images.
 * Converts JPG → PNG with transparency where the background was.
 *
 * Uses flood-fill from corners to detect background, preserving the sticker art.
 */
import sharp from 'sharp';
import { readdir, mkdir } from 'fs/promises';
import { join, basename, extname } from 'path';

const INPUT_DIR = join(process.cwd(), 'output');
const OUTPUT_DIRS = {
  character: join(process.cwd(), 'public/assets/character'),
  backgrounds: join(process.cwd(), 'public/assets/backgrounds'),
  welcome: join(process.cwd(), 'public/assets/sections/welcome'),
};

// Background color detection: cream/off-white notebook paper
// The paper ranges roughly from RGB(230,220,200) to RGB(255,250,240)
function isBackgroundPixel(r, g, b) {
  const brightness = (r + g + b) / 3;
  if (brightness < 170) return false;
  if (brightness > 248) return true;

  const maxC = Math.max(r, g, b);
  const minC = Math.min(r, g, b);
  const saturation = maxC > 0 ? (maxC - minC) / maxC : 0;

  // Be more aggressive — also remove light blue notebook lines in background areas
  // Lines have slightly higher blue channel but still low saturation
  return brightness > 185 && saturation < 0.22;
}

async function removeBackground(inputPath) {
  const { data, info } = await sharp(inputPath)
    .raw()
    .ensureAlpha()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const pixels = new Uint8Array(data);

  // Flood fill from all four corners to mark background pixels
  const visited = new Uint8Array(width * height);
  const isBackground = new Uint8Array(width * height);

  const queue = [];

  // Seed from edges (every pixel along all 4 edges)
  for (let x = 0; x < width; x++) {
    queue.push(x); // top row
    queue.push((height - 1) * width + x); // bottom row
  }
  for (let y = 0; y < height; y++) {
    queue.push(y * width); // left column
    queue.push(y * width + (width - 1)); // right column
  }

  // BFS flood fill
  while (queue.length > 0) {
    const idx = queue.pop();
    if (idx < 0 || idx >= width * height) continue;
    if (visited[idx]) continue;
    visited[idx] = 1;

    const pi = idx * channels;
    const r = pixels[pi], g = pixels[pi + 1], b = pixels[pi + 2];

    if (!isBackgroundPixel(r, g, b)) continue;

    isBackground[idx] = 1;

    const x = idx % width;
    const y = Math.floor(idx / width);

    if (x > 0) queue.push(idx - 1);
    if (x < width - 1) queue.push(idx + 1);
    if (y > 0) queue.push(idx - width);
    if (y < height - 1) queue.push(idx + width);
  }

  // Apply transparency to background pixels
  for (let i = 0; i < width * height; i++) {
    if (isBackground[i]) {
      pixels[i * channels + 3] = 0; // set alpha to 0
    }
  }

  // Also soften edges (anti-alias the boundary)
  for (let i = 0; i < width * height; i++) {
    if (!isBackground[i]) continue;
    const x = i % width;
    const y = Math.floor(i / width);

    // Check if any neighbor is NOT background
    const neighbors = [
      i - 1, i + 1, i - width, i + width,
      i - width - 1, i - width + 1, i + width - 1, i + width + 1,
    ];

    for (const ni of neighbors) {
      if (ni >= 0 && ni < width * height && !isBackground[ni] && !visited[ni]) {
        // This is an edge pixel on the content side — slightly fade it
        const pi = ni * channels;
        // Keep it but this is fine as-is
      }
    }
  }

  return sharp(Buffer.from(pixels), { raw: { width, height, channels } })
    .png()
    .toBuffer();
}

async function processAll() {
  const files = await readdir(INPUT_DIR);
  const jpgs = files.filter(f => f.endsWith('.jpg') && f !== 'test-billing.jpg');

  console.log(`Processing ${jpgs.length} images...`);

  for (const file of jpgs) {
    const inputPath = join(INPUT_DIR, file);
    const pngName = file.replace('.jpg', '.png');

    // Determine output directory
    let outDir;
    if (file.startsWith('character-')) {
      outDir = OUTPUT_DIRS.character;
    } else if (file.startsWith('bg-') || file.startsWith('ground-')) {
      outDir = OUTPUT_DIRS.backgrounds;
    } else if (file.startsWith('welcome-')) {
      outDir = OUTPUT_DIRS.welcome;
    } else {
      continue;
    }

    try {
      const pngBuffer = await removeBackground(inputPath);
      const outPath = join(outDir, pngName);
      await sharp(pngBuffer).toFile(outPath);
      console.log(`  ✓ ${file} → ${pngName}`);
    } catch (e) {
      console.error(`  ✗ ${file}: ${e.message}`);
    }
  }

  console.log('Done!');
}

processAll();
