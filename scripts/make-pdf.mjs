// Gera public/ricardo-dias-cv.pdf a partir da versão de impressão do site.
// O telemóvel vem de .env.local (CV_PHONE=...), que não vai para o Git, e só entra no PDF.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { withSite, rootDir } from './lib.mjs';

try {
  process.loadEnvFile(join(rootDir, '.env.local'));
} catch {
  console.warn('Sem .env.local: o PDF sai sem telemóvel.');
}
const phone = process.env.CV_PHONE ?? '';
const out = join(rootDir, 'public', 'ricardo-dias-cv.pdf');

await withSite(async ({ browser, url }) => {
  const page = await browser.newPage();
  await page.emulateMedia({ media: 'print', colorScheme: 'light' });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate((p) => document.querySelectorAll('[data-phone]').forEach((el) => (el.textContent = p)), phone);
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
});

const pages = (readFileSync(out, 'latin1').match(/\/Type\s*\/Page[^s]/g) ?? []).length;
console.log(`PDF gerado: public/ricardo-dias-cv.pdf (${pages} página${pages === 1 ? '' : 's'})`);
if (pages > 2) {
  console.error('O PDF passa de 2 páginas: encurta o conteúdo ou ajusta o @media print.');
  process.exitCode = 1;
}
