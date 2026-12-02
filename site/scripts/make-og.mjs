/**
 * Generates the default social-share image at public/og-default.png (1200x630).
 *
 *   node scripts/make-og.mjs
 *
 * Re-run after changing the name, tagline or portrait. Kept as a script rather
 * than a build step so the image is committed and the build stays fast.
 */
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const W = 1200;
const H = 630;
const PORTRAIT = 360;

const panel = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0d1418"/>
      <stop offset="1" stop-color="#0f3d42"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect x="0" y="0" width="8" height="${H}" fill="#5cc4ca"/>

  <text x="72" y="196" font-family="Georgia, 'Times New Roman', serif"
        font-size="76" fill="#ffffff">Raison Dsouza</text>

  <text x="72" y="266" font-family="Helvetica, Arial, sans-serif"
        font-size="30" fill="#5cc4ca">Machine learning for inverse problems</text>
  <text x="72" y="308" font-family="Helvetica, Arial, sans-serif"
        font-size="30" fill="#5cc4ca">in scientific imaging</text>

  <line x1="72" y1="368" x2="620" y2="368" stroke="#2a4a4e" stroke-width="1"/>

  <text x="72" y="416" font-family="Helvetica, Arial, sans-serif"
        font-size="24" fill="#9ba2ae">Assistant Scientist</text>
  <text x="72" y="452" font-family="Helvetica, Arial, sans-serif"
        font-size="24" fill="#9ba2ae">Morgridge Institute for Research</text>

  <text x="72" y="546" font-family="Helvetica, Arial, sans-serif"
        font-size="22" fill="#6f7783">rdsza.github.io</text>
</svg>
`);

const portrait = await sharp(join(ROOT, 'src/assets/portrait.jpg'))
  .resize({ width: PORTRAIT, height: PORTRAIT, fit: 'cover', position: 'top' })
  .composite([
    {
      input: Buffer.from(
        `<svg width="${PORTRAIT}" height="${PORTRAIT}"><circle cx="${PORTRAIT / 2}" cy="${
          PORTRAIT / 2
        }" r="${PORTRAIT / 2}" fill="#fff"/></svg>`
      ),
      blend: 'dest-in',
    },
  ])
  .png()
  .toBuffer();

const out = join(ROOT, 'public/og-default.png');
await sharp(panel)
  .composite([{ input: portrait, left: W - PORTRAIT - 80, top: (H - PORTRAIT) / 2 }])
  .png({ compressionLevel: 9 })
  .toFile(out);

const meta = await sharp(out).metadata();
console.log(`og-default.png written: ${meta.width}x${meta.height}`);
