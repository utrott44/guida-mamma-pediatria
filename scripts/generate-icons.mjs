// Genera icone PWA (SVG + PNG) e immagine OpenGraph a partire dalla mascotte
// e da src/config.ts. Uso: `npm run icons` (richiede Node >= 22.6 per i .ts).
import { writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import sharp from 'sharp';
import { MASCOT_MARKUP } from '../src/components/mascotMarkup.ts';
import { config } from '../src/config.ts';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const pub = path.join(root, 'public');
const iconsDir = path.join(pub, 'icons');
await mkdir(iconsDir, { recursive: true });

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

/** Icona quadrata: sfondo turchese, cerchio crema con l'orsetto ritagliato */
function iconSvg({ maskable = false } = {}) {
  const circleR = maskable ? 168 : 200;
  const scale = maskable ? 2.6 : 3.1;
  const offset = 256 - 60 * scale;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs><clipPath id="c"><circle cx="256" cy="262" r="${circleR}"/></clipPath></defs>
  <rect width="512" height="512" rx="${maskable ? 0 : 112}" fill="#00B8D4"/>
  <circle cx="256" cy="274" r="${circleR}" fill="#0093AA"/>
  <circle cx="256" cy="262" r="${circleR}" fill="#FFF8EC"/>
  <g clip-path="url(#c)"><g transform="translate(${offset} ${offset + 22}) scale(${scale})">${MASCOT_MARKUP}</g></g>
</svg>`;
}

function ogSvg() {
  const tiles = ['#00B8D4', '#FF6B6B', '#FFB703', '#9B72CF', '#B388EB', '#2EC4B6'];
  const tileRow = tiles
    .map(
      (c, i) =>
        `<rect x="${560 + i * 92}" y="486" width="76" height="76" rx="22" fill="${c}"/>`,
    )
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630">
  <defs><clipPath id="c"><circle cx="290" cy="315" r="215"/></clipPath>
  <pattern id="d" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="3" fill="#00B8D4" opacity=".14"/></pattern></defs>
  <rect width="1200" height="630" fill="#FFF9F0"/>
  <rect x="0" y="0" width="1200" height="630" fill="url(#d)"/>
  <circle cx="290" cy="331" r="215" fill="#0093AA"/>
  <circle cx="290" cy="315" r="215" fill="#00B8D4"/>
  <g clip-path="url(#c)"><g transform="translate(95 128) scale(3.25)">${MASCOT_MARKUP}</g></g>
  <rect x="560" y="92" width="250" height="56" rx="28" fill="#FFB703"/>
  <text x="685" y="130" text-anchor="middle" font-family="Nunito, 'Arial Rounded MT Bold', Arial, sans-serif" font-size="30" font-weight="900" fill="#1D2345">${esc(config.appName)}</text>
  <text x="560" y="232" font-family="Nunito, 'Arial Rounded MT Bold', Arial, sans-serif" font-size="68" font-weight="900" fill="#1D2345">${esc(config.doctorName)}</text>
  <text x="560" y="310" font-family="Nunito, 'Arial Rounded MT Bold', Arial, sans-serif" font-size="58" font-weight="800" fill="#0089A0">${esc(config.tagline)}</text>
  <text x="560" y="380" font-family="Nunito, Arial, sans-serif" font-size="30" font-weight="700" fill="#4A5275">Sintomi · Crescita OMS · Latte · Pediatra</text>
  <text x="560" y="430" font-family="Nunito, Arial, sans-serif" font-size="26" font-weight="600" fill="#6B7392">Tutto sul tuo telefono, senza registrazione</text>
  ${tileRow}
</svg>`;
}

const icon = iconSvg();
const maskable = iconSvg({ maskable: true });
await writeFile(path.join(iconsDir, 'icon.svg'), icon);
await writeFile(path.join(iconsDir, 'icon-maskable.svg'), maskable);

const png = (svg, size, file) =>
  sharp(Buffer.from(svg), { density: 300 }).resize(size, size).png().toFile(path.join(iconsDir, file));

await png(icon, 192, 'icon-192.png');
await png(icon, 512, 'icon-512.png');
await png(maskable, 512, 'icon-maskable-512.png');
await png(maskable, 180, 'apple-touch-icon.png');

const og = ogSvg();
await writeFile(path.join(pub, 'og-image.svg'), og);
await sharp(Buffer.from(og), { density: 144 }).resize(1200, 630).png().toFile(path.join(pub, 'og-image.png'));

console.log('✓ Icone e og-image generate in public/');
