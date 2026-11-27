// Makes the website icons and the social sharing image from the app logo.
// Run: npm run images
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const logo = path.join(root, '..', 'ILR-Days-App', 'assets', 'logo.png');
const out = (name) => path.join(root, 'public', name);

for (const [name, size] of [['icon-512.png', 512], ['apple-touch-icon.png', 180], ['icon-96.png', 96], ['favicon-32.png', 32]]) {
  await sharp(logo).resize(size, size).png().toFile(out(name));
}
await sharp(logo).resize(32, 32).png().toFile(out('favicon.ico'));

const text = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050f21"/><stop offset="1" stop-color="#123a5c"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <g font-family="Georgia, serif" fill="#fff">
    <text x="80" y="170" font-size="34" fill="#2ff0c8" font-family="Arial, sans-serif" font-weight="700">ILR Days</text>
    <text x="80" y="300" font-size="84">Every day abroad,</text>
    <text x="80" y="400" font-size="84" font-style="italic" fill="#ffc73a">counted.</text>
    <text x="80" y="500" font-size="30" fill="#cfe3ee" font-family="Arial, sans-serif">UK ILR and citizenship absence tracker</text>
  </g>
</svg>`);
const badge = await sharp(logo).resize(300, 300)
  .composite([{ input: Buffer.from('<svg width="300" height="300"><rect width="300" height="300" rx="66"/></svg>'), blend: 'dest-in' }])
  .png().toBuffer();
await sharp(text).composite([{ input: badge, left: 830, top: 165 }]).png().toFile(out('og-image.png'));
console.log('images written to public/');
