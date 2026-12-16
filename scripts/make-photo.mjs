// Prepara a foto do site e do PDF: recorta um quadrado à volta da cara e grava public/foto.webp (480x480).
// Uso: npm run photo -- caminho/para/a-foto.jpg
import { readFileSync, writeFileSync } from 'node:fs';
import { extname } from 'node:path';
import { chromium } from 'playwright-core';

const SIZE = 480; // px; chega para o ecrã (2x) e para a impressão
const ZOOM = 0.72; // fração do lado da foto que fica no recorte (1 = foto inteira)
const FOCUS = { x: 0.51, y: 0.44 }; // centro do recorte, em fração da largura e da altura

const input = process.argv[2];
if (!input) {
  console.error('Uso: npm run photo -- caminho/para/a-foto.jpg');
  process.exit(1);
}
const mime = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' }[extname(input).toLowerCase()];
if (!mime) throw new Error(`Formato não suportado: ${input}`);
const src = `data:${mime};base64,${readFileSync(input).toString('base64')}`;

const browser = await chromium.launch({ channel: process.env.CV_BROWSER ?? 'msedge' });
try {
  const page = await browser.newPage();
  const out = await page.evaluate(
    async ({ src, SIZE, ZOOM, FOCUS }) => {
      const img = new Image();
      img.src = src;
      await img.decode();
      const side = Math.min(img.naturalWidth, img.naturalHeight) * ZOOM;
      const clamp = (v, max) => Math.max(0, Math.min(v, max - side));
      const sx = clamp(img.naturalWidth * FOCUS.x - side / 2, img.naturalWidth);
      const sy = clamp(img.naturalHeight * FOCUS.y - side / 2, img.naturalHeight);
      const canvas = Object.assign(document.createElement('canvas'), { width: SIZE, height: SIZE });
      const ctx = canvas.getContext('2d');
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, sx, sy, side, side, 0, 0, SIZE, SIZE);
      return canvas.toDataURL('image/webp', 0.86);
    },
    { src, SIZE, ZOOM, FOCUS },
  );
  writeFileSync('public/foto.webp', Buffer.from(out.split(',')[1], 'base64'));
  console.log('Foto gerada: public/foto.webp');
} finally {
  await browser.close();
}
