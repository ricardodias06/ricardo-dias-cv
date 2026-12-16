// Gera public/og.png (1200×630): a imagem que aparece ao partilhar o link (LinkedIn, WhatsApp, email).
import { join } from 'node:path';
import { cv } from '../src/cv.mjs';
import { heroTopology } from '../src/render/topology.mjs';
import { esc } from '../src/render/util.mjs';
import { withSite, rootDir } from './lib.mjs';

const html = (base) => `<!doctype html><html lang="pt-PT"><head><meta charset="utf-8"><base href="${base}">
<link rel="stylesheet" href="styles.css">
<style>
  body {
    width: 1200px; height: 630px; overflow: hidden; display: grid; grid-template-columns: 1fr 500px; gap: 48px; align-items: center; padding: 0 64px;
    background-image: linear-gradient(var(--grid) 1px, transparent 1px), linear-gradient(90deg, var(--grid) 1px, transparent 1px);
    background-size: 24px 24px;
  }
  h1 { font-size: 72px; font-weight: 600; letter-spacing: -0.025em; line-height: 1.05; }
  .headline { font-size: 26px; margin-top: 22px; }
  .availability { font-size: 21px; margin-top: 22px; }
  .hero-map { width: 500px; padding: 10px; }
  .site { position: absolute; left: 64px; bottom: 36px; font-size: 18px; color: var(--muted); }
</style></head><body>
  <div>
    <h1>${esc(cv.person.name)}</h1>
    <p class="headline">${esc(cv.person.headline)}</p>
    <p class="availability"><span class="led"></span>Estágio curricular a partir de fevereiro de 2027</p>
  </div>
  <div class="hero-map">${heroTopology(cv)}</div>
  <p class="site">${esc(cv.site.replace('https://', ''))}</p>
</body></html>`;

await withSite(async ({ browser, url }) => {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
  await page.setContent(html(url), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(rootDir, 'public', 'og.png') });
});
console.log('Imagem gerada: public/og.png');
