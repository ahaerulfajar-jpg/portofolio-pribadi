// Utilitas dev: membuat gambar Open Graph (PNG) dan CV placeholder (PDF).
// Jalankan dengan: node scripts/generate-assets.mjs
import { mkdir, writeFile } from 'node:fs/promises';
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

  <circle cx="960" cy="330" r="190" fill="none" stroke="#22d3ee" stroke-opacity="0.18"/>
  <circle cx="960" cy="330" r="140" fill="none" stroke="#a855f7" stroke-opacity="0.22"/>
  <circle cx="960" cy="330" r="92" fill="url(#accent)" fill-opacity="0.9"/>
  <text x="960" y="352" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="58" font-weight="700" fill="#08080c">NA</text>

  <text x="80" y="150" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="700" letter-spacing="6" fill="#22d3ee">PORTFOLIO</text>
  <text x="78" y="270" font-family="Segoe UI, Arial, sans-serif" font-size="84" font-weight="700" fill="#ffffff">Nama Anda</text>
  <text x="80" y="336" font-family="Segoe UI, Arial, sans-serif" font-size="40" font-weight="600" fill="url(#accent)">Frontend Developer</text>
  <text x="80" y="404" font-family="Segoe UI, Arial, sans-serif" font-size="24" fill="#94a3b8">Fast, accessible, and delightful web interfaces.</text>

  <rect x="80" y="470" width="470" height="2" fill="#ffffff" fill-opacity="0.1"/>
  <text x="80" y="522" font-family="Segoe UI, Arial, sans-serif" font-size="22" fill="#64748b">hello@example.com</text>
  <text x="80" y="558" font-family="Segoe UI, Arial, sans-serif" font-size="22" fill="#64748b">Jakarta, Indonesia</text>
</svg>`;

await mkdir(publicDir, { recursive: true });
await sharp(Buffer.from(ogSvg)).png().toFile(path.join(publicDir, 'og-image.png'));

/** ---------- CV placeholder (PDF) ---------- */
const content = `BT /F2 30 Tf 72 760 Td (NAMA ANDA) Tj ET
BT /F1 14 Tf 72 728 Td (Frontend Developer) Tj ET
BT /F1 11 Tf 72 692 Td (Email: hello@example.com   |   Jakarta, Indonesia) Tj ET
BT /F1 11 Tf 72 640 Td (Ini adalah file CV placeholder.) Tj ET
BT /F1 11 Tf 72 620 Td (Ganti public/cv.pdf dengan CV asli Anda.) Tj ET
BT /F1 11 Tf 72 600 Td (This is a placeholder CV. Replace public/cv.pdf with your real CV.) Tj ET`;

const objects = [
  '<< /Type /Catalog /Pages 2 0 R >>',
  '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
  '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>',
  `<< /Length ${Buffer.byteLength(content, 'latin1')} >>\nstream\n${content}\nendstream`,
];

const header = Buffer.from('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n', 'latin1');
const offsets = [];
let body = '';
let offset = header.length;

objects.forEach((object, index) => {
  offsets.push(offset);
  const chunk = `${index + 1} 0 obj\n${object}\nendobj\n`;
  body += chunk;
  offset += Buffer.byteLength(chunk, 'latin1');
});

const xrefStart = offset;
let xref = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
for (const value of offsets) {
  xref += `${String(value).padStart(10, '0')} 00000 n \n`;
}
const trailer = `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

await writeFile(
  path.join(publicDir, 'cv.pdf'),
  Buffer.concat([header, Buffer.from(body, 'latin1'), Buffer.from(xref + trailer, 'latin1')]),
);

console.log('✔ public/og-image.png dan public/cv.pdf berhasil dibuat.');
