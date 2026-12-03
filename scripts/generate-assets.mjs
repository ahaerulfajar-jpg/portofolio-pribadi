// Utilitas dev: membuat gambar Open Graph (PNG).
// Jalankan dengan: node scripts/generate-assets.mjs
import { existsSync } from 'node:fs';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const publicDir = path.join(root, 'public');

/** ---------- Gambar Open Graph ---------- */
const ogSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#08080c"/>
      <stop offset="1" stop-color="#120f24"/>
    </linearGradient>
    <radialGradient id="glow1" cx="0.85" cy="0.1" r="0.6">
      <stop offset="0" stop-color="#a855f7" stop-opacity="0.5"/>
      <stop offset="1" stop-color="#a855f7" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow2" cx="0.05" cy="0.9" r="0.55">
      <stop offset="0" stop-color="#22d3ee" stop-opacity="0.35"/>
      <stop offset="1" stop-color="#22d3ee" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#22d3ee"/>
      <stop offset="1" stop-color="#a855f7"/>
    </linearGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M48 0H0V48" fill="none" stroke="#ffffff" stroke-opacity="0.05"/>
    </pattern>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <rect width="1200" height="630" fill="url(#glow1)"/>
  <rect width="1200" height="630" fill="url(#glow2)"/>

  <circle cx="1010" cy="330" r="190" fill="none" stroke="#22d3ee" stroke-opacity="0.18"/>
  <circle cx="1010" cy="330" r="140" fill="none" stroke="#a855f7" stroke-opacity="0.22"/>

  <text x="80" y="150" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="700" letter-spacing="6" fill="#22d3ee">PORTFOLIO</text>
  <text x="78" y="266" font-family="Segoe UI, Arial, sans-serif" font-size="68" font-weight="700" fill="#ffffff">A. Haerul Fajar S.</text>
  <text x="80" y="332" font-family="Segoe UI, Arial, sans-serif" font-size="40" font-weight="600" fill="url(#accent)">Web Developer</text>
  <text x="80" y="400" font-family="Segoe UI, Arial, sans-serif" font-size="24" fill="#94a3b8">Responsive, functional, and user-friendly web experiences.</text>

  <rect x="80" y="470" width="470" height="2" fill="#ffffff" fill-opacity="0.1"/>
  <text x="80" y="522" font-family="Segoe UI, Arial, sans-serif" font-size="22" fill="#64748b">ahaerulfajar@gmail.com</text>
  <text x="80" y="558" font-family="Segoe UI, Arial, sans-serif" font-size="22" fill="#64748b">Sinjai Selatan, Sulawesi Selatan</text>
</svg>`;

await mkdir(publicDir, { recursive: true });

const logoSize = 260;
const logo = await sharp(path.join(publicDir, 'images', 'brand', 'logo.png'))
  .resize(logoSize, logoSize, {
    fit: 'contain',
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  })
  .toBuffer();

await sharp(Buffer.from(ogSvg))
  .composite([
    {
      input: logo,
      left: 1010 - logoSize / 2,
      top: 330 - logoSize / 2,
    },
  ])
  .png()
  .toFile(path.join(publicDir, 'og-image.png'));

console.log('✔ public/og-image.png berhasil dibuat.');

/** ---------- Foto profil untuk Hero ---------- */
const portraitDir = path.join(publicDir, 'images', 'profile');
const portraitSourceCandidates = [
  path.join(root, 'haerul fajar.png'),
  path.join(portraitDir, 'haerul fajar.png'),
];
let portraitSource = portraitSourceCandidates.find((p) => existsSync(p));
if (!portraitSource) {
  throw new Error('Sumber foto profil tidak ditemukan: haerul fajar.png');
}

await mkdir(portraitDir, { recursive: true });

// Crop 3:4 upper-body: kepala sampai dada, mempertahankan dasi dan jas.
const sourceMeta = await sharp(portraitSource).metadata();
const sourceWidth = sourceMeta.width ?? 1142;
const sourceHeight = sourceMeta.height ?? 1600;
const cropWidth = Math.round(sourceWidth * 0.86);
const cropHeight = Math.round((cropWidth * 4) / 3);
const crop = {
  left: Math.round((sourceWidth - cropWidth) / 2),
  top: Math.round(sourceHeight * 0.03),
  width: cropWidth,
  height: cropHeight,
};

for (const [width, filename, format] of [
  [900, 'portrait.webp', 'webp'],
  [600, 'portrait-600.webp', 'webp'],
  [900, 'portrait.png', 'png'],
]) {
  let pipeline = sharp(portraitSource)
    .extract(crop)
    .resize(width, Math.round((width * 4) / 3), { fit: 'fill' });
  pipeline =
    format === 'png' ? pipeline.png({ compressionLevel: 9 }) : pipeline.webp({ quality: 88 });
  await pipeline.toFile(path.join(portraitDir, filename));

  console.log(`✔ public/images/profile/${filename} berhasil dibuat.`);
}
