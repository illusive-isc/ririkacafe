// Rebuilds src/assets/cast/cast-01.webp .. cast-NN.webp from the numbered
// PNGs in this folder (1.png, 2.png, ...). Re-run this any time the
// numbering here changes to pick up the new left-to-right order.
//
// Usage: double-click rebuild-webp.bat, or `node rebuild-webp.mjs`.

import sharp from 'sharp';
import { readdirSync, mkdirSync } from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';

const here = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(here, '../../../src/assets/cast');
mkdirSync(outDir, { recursive: true });

const files = readdirSync(here)
  .filter((f) => /^\d+\.png$/i.test(f))
  .sort((a, b) => parseInt(a) - parseInt(b));

if (!files.length) {
  console.log('No numbered PNGs (1.png, 2.png, ...) found in this folder.');
  process.exit(1);
}

for (const file of files) {
  const n = parseInt(file);
  const inPath = path.join(here, file);
  const outName = `cast-${String(n).padStart(2, '0')}.webp`;
  const outPath = path.join(outDir, outName);

  await sharp(inPath)
    .trim({ threshold: 8 })
    .resize({ height: 1000, withoutEnlargement: true })
    .webp({ quality: 82, alphaQuality: 90 })
    .toFile(outPath);

  const meta = await sharp(outPath).metadata();
  console.log(`${file} -> ${outName}  (${meta.width}x${meta.height})`);
}

console.log(`\nDone. ${files.length} image(s) written to src/assets/cast/.`);
