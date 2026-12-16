// Gerador estático: src/cv.mjs → dist/. Sem dependências nativas.
import { mkdirSync, writeFileSync, copyFileSync, cpSync, rmSync, existsSync } from 'node:fs';
import { cv } from './src/cv.mjs';
import { renderPage } from './src/render/page.mjs';

const out = new URL('./dist/', import.meta.url);
const p = (rel) => new URL(rel, out);

rmSync(out, { recursive: true, force: true });
mkdirSync(p('fonts/'), { recursive: true });

writeFileSync(p('index.html'), renderPage(cv));
copyFileSync(new URL('./src/styles.css', import.meta.url), p('styles.css'));
copyFileSync(new URL('./src/site.js', import.meta.url), p('site.js'));

const fonts = {
  'plex-sans-400': '@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-400-normal.woff2',
  'plex-sans-500': '@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-500-normal.woff2',
  'plex-sans-600': '@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff2',
  'plex-mono-400': '@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2',
  'plex-mono-500': '@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2',
};
for (const [name, file] of Object.entries(fonts)) {
  copyFileSync(new URL(`./node_modules/${file}`, import.meta.url), p(`fonts/${name}.woff2`));
}

const pub = new URL('./public/', import.meta.url);
if (existsSync(pub)) cpSync(pub, out, { recursive: true });

console.log('dist/ gerado');
