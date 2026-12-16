// Gera public/og.png (1200×630): a imagem que aparece ao partilhar o link (LinkedIn, WhatsApp, email).
import { join } from 'node:path';
import { cv } from '../src/cv.mjs';
import { heroTopology } from '../src/render/topology.mjs';
import { esc } from '../src/render/util.mjs';
import { withSite, rootDir } from './lib.mjs';

const html = (base) => `<!doctype html><html lang="pt-PT"><head><meta charset="utf-8"><base href="${base}">
<link rel="stylesheet" href="styles.css">
<style>
  body { width: 1200px; height: 630px; overflow: hidden; display: grid; grid-template-columns: 1fr 520px; gap: 40px; align-items: center; padding: 0 64px; }
  h1 { font-size: 76px; font-weight: 600; letter-spacing: -0.03em; margin: 14px 0 18px; }
  .role { font-size: 25px; }
  .status { font-size: 20px; margin-top: 28px; }
  .cli { font-size: 20px; }
  .map-card { width: 520px; }
  .site { position: absolute; left: 64px; bottom: 34px; font: 500 18px var(--mono); color: var(--muted); }
</style></head><body>
  <div>
    <p class="cli"><span class="prompt">R1#</span> show hostname</p>
    <h1>${esc(cv.person.name)}</h1>
    <p class="role">${esc(cv.person.role)} · <strong>${esc(cv.person.focus)}</strong></p>
    <p class="status"><span class="led-dot"></span>Disponível para estágio curricular · fev 2027</p>
  </div>
  <div class="map-card">${heroTopology(cv)}</div>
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
